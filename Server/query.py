import base64
import json
import os
from dotenv import load_dotenv
import shutil
from youtube_transcript_api import YouTubeTranscriptApi
from iso639 import Lang
from google.cloud import translate_v2 as translate

from langchain.vectorstores import FAISS
from langchain.embeddings.openai import OpenAIEmbeddings
from langchain.llms import OpenAI
from langchain.chat_models import ChatOpenAI
from langchain.callbacks import get_openai_callback

from embeddings import CreateEmbeddings
from chains import CreateChain
import datetime
import re

load_dotenv()
os.environ['GOOGLE_APPLICATION_CREDENTIALS'] = r'GoogleServices.json'

OPENAI_API = os.getenv("OPENAI_KEY")
embeddings = OpenAIEmbeddings(openai_api_key=OPENAI_API)  # max tokens 8000
llm = OpenAI(temperature=0.6, openai_api_key=OPENAI_API)  # max tokens 4000
chat_llm = ChatOpenAI(
    temperature=0, model_name="gpt-3.5-turbo-16k", openai_api_key=OPENAI_API)  # Approx cost is about $0.10 for 20,000 Tokens
MAX_ITERATIONS = 4

# Default Reply template
REPLY_TO_SEND = {"tabID": "",
                 "replay": "Somthing went wrong in my server!<br>Please try again in a while...",
                 "isError": True,
                 "usage": 0}


def youtube_query(inputs, user_name, user_id):
    global REPLY_TO_SEND
    """
    1: If Request is summary then return summary
    2: Get CC of video
    3: Chunk those CC, Create embeddings and get vectorDB
    4: Get YT_QA Chain
    5: Get timestamps based on source_docs
    """

    vid_id = inputs['content']['vid_id']
    user_lang = inputs['content']['lang']
    user_lang_code = Lang(user_lang).pt1
    REPLY_TO_SEND["tabID"] = inputs['tabID']

    # 1: Check if request is summary
    if inputs['userMessage'].lower() in ["summarize", "summary"]:
        # Validate YT_CC before summarizing
        trans_list = YouTubeTranscriptApi.list_transcripts(vid_id)
        if not trans_list:
            REPLY_TO_SEND['replay'], REPLY_TO_SEND[
                'isError'] = "I process things based on the CC/Subtitles of a video!<br>It seems subtitles are not available for this video :(", True
            return REPLY_TO_SEND

        # Get YT Summary
        with get_openai_callback() as cb:
            summary = CreateChain(llm).get_yt_summary(
                vid_id, user_lang)
            REPLY_TO_SEND['usage'] = round(cb.total_tokens)

        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = summary, False
        return REPLY_TO_SEND

    # IF Request is not summary...
    req_tab_id = inputs['tabID']
    vector_path = f"temp/{user_id+str(req_tab_id)+vid_id}"

    # Check if we already have a vectorDB for the provide vid_id
    if not os.path.isdir(vector_path):
        # 2: get yt_cc
        yt_cc, cc_lang = get_yt_cc(vid_id, user_lang_code)
        if yt_cc == "error":
            return REPLY_TO_SEND

        # 3: Create and Get vectorDB
        yt_docs = CreateEmbeddings(vector_path).get_YT_docs(yt_cc)
        vector_db = CreateEmbeddings(
            vector_path).get_vector_db(yt_docs, cc_lang)
        vector_lang = cc_lang
    else:
        # if exist then asign that as DB for this call
        vector_db = FAISS.load_local(vector_path, embeddings)
        # get language from vectorDB
        with open(f"{vector_path}/doc_details.json") as f:
            vector_db_details = json.load(f)
        vector_lang = vector_db_details['doc_language']

    # Get user's query
    if vector_lang != user_lang_code:
        # User's input query is not in vectorDB's language, translate it - Translation will be usefull when querying vector DB
        try:
            translation = translate_text(vector_lang, inputs['userMessage'])
            user_query = translation['translatedText']
        except:
            user_query = inputs['userMessage']
    else:
        user_query = inputs['userMessage']

    # 4:Get YT QA
    qa_chain = CreateChain(chat_llm).get_yt_chain(vector_db)
    # chat history
    chat_history = format_chat_history(inputs['chatHistory'], user_name)
    # To get the token usage we need to call 'get_openai_callback'
    with get_openai_callback() as cb:
        out = qa_chain({"query": user_query, "user_name": user_name, "video_title": inputs['content']['vid_title'], "chat_history": chat_history, "question": user_query,
                        "language": user_lang})
        REPLY_TO_SEND['usage'] = round(cb.total_tokens)

    # Extract the JSON object part from output
    json_matches = re.findall(r'\{(.*?)\}', out['result'])
    if not json_matches:
        # The model did not out put any JSON object
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "I have a hard time understanding your message. Can you please send the same message in a different way?", True
        return REPLY_TO_SEND

    try:
        json_obj = '{'+json_matches[0]+'}'
        json_obj = json.loads(json_obj)
    except Exception as e:
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "I have a hard time understanding your message. Can you please send the same message in a different way?", True
        return REPLY_TO_SEND

    if "Answer" not in json_obj or "Show_Reference" not in json_obj:
        # Did not got the expected keys from model
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "I have a hard time understanding your message. Can you please send the same message in a different way?", True
        return REPLY_TO_SEND

    answer = json_obj["Answer"]

    # validating Boolean in 'Show_Reference'
    if type(json_obj["Show_Reference"]) == bool:
        show_ref = json_obj["Show_Reference"]
    elif json_obj["Show_Reference"].lower() == "true":
        show_ref = True
    else:
        show_ref = False

    if show_ref and "Time_Stamp" in json_obj:
        # 5: getting timestamp
        try:
            time_stamp = str(datetime.timedelta(
                seconds=float(json_obj['Time_Stamp']))).split(".")[0]
            time = f"<div class=\"refers\"> {time_stamp}</div>\n"
        except:
            time = f"<div>N/A</div>\n"

        final_answer = f"{answer}\n\nReference:\n{time}"
    else:
        final_answer = answer

    # HTML Formatting
    final_answer = final_answer.replace('\n', '<br>')
    REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = final_answer, False

    return REPLY_TO_SEND


def get_yt_cc(vid_id, user_lang_code):
    try:
        transcript_list = YouTubeTranscriptApi.list_transcripts(vid_id)
        transcript = transcript_list.find_transcript([user_lang_code, 'en'])
    except Exception as e:
        # No transcripts found
        yt_cc, cc_lang = 'error', None
        REPLY_TO_SEND["isError"] = True
        if e.CAUSE_MESSAGE == "Subtitles are disabled for this video" or e.CAUSE_MESSAGE == "No transcripts are available for this video":
            REPLY_TO_SEND[
                "replay"] = f"I process things based on the CC/Subtitles of a video!<br>It seems {e.CAUSE_MESSAGE} :("
        else:
            REPLY_TO_SEND["replay"] = "Somthing went wrong with this video (maybe subtitles are not available), Please try with another video!"
        return yt_cc, cc_lang

    if transcript.language_code == user_lang_code:
        # User's language available
        yt_cc, cc_lang = transcript.fetch(), user_lang_code
    elif transcript.is_translatable:
        # Try to find a translation
        possible_translations = transcript.translation_languages
        translation_found = False
        for lang in possible_translations:
            if lang['language_code'] == user_lang_code:
                # User's language available as a translation
                yt_cc = transcript.translate(user_lang_code).fetch()
                cc_lang = user_lang_code
                translation_found = True
                break
        if not translation_found:
            # No translation found for user's language, default to English
            yt_cc, cc_lang = transcript.fetch(), 'en'
    else:
        # Default to English
        yt_cc, cc_lang = transcript.fetch(), 'en'

    if yt_cc[-1]['start'] >= 43200:
        # disabling very longer videos
        yt_cc, cc_lang = 'error', None
        REPLY_TO_SEND["isError"] = True
        REPLY_TO_SEND["replay"] = "This video is way too long :("

    return yt_cc, cc_lang


def gmail_query(inputs, user_name):
    global REPLY_TO_SEND
    """
    1: Validate email message
    2: Remove white spaces and line breakes
    3: Chcek length of text
    4: Get LLM Chain and Run
    4: TODO Create Embeddings if emails length in too large
    5: Format HTML Response and send
    """
    REPLY_TO_SEND["tabID"] = inputs['tabID']
    # 1: Checking if email list is empty
    if len(inputs['content']['messages']) == 0:
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "Something went wrong while collecting emails! Please try opening in a new tab.", True
        return REPLY_TO_SEND

    # 2: Removing unwanted characters and white spaces from email texts
    messages = []
    for message in inputs['content']['messages']:
        message = " ".join(message.split())
        message = message.strip()
        message = message.replace("\n", "")
        messages.append(message)

    # Determining if there a list of emails or just a single email to the prompt template
    if len(messages) > 1:
        email_type = "list of emails and replies"
    else:
        email_type = "raw text from an email"

    num_words = 0
    for message in messages:
        words = message.split()
        num_words += len(words)

    # 3: Checking if text is too long
    if num_words >= 8000:
        # TODO Create embedings and proceed query (RetrievalQA)
        REPLY_TO_SEND['replay'], REPLY_TO_SEND[
            'isError'] = "This email is way to big for me to process :(", True
        return REPLY_TO_SEND
    else:
        # 4: LLM Chain and RUN
        chain = CreateChain(chat_llm).get_gmail_chain()
        # chat history
        chat_history = format_chat_history(inputs['chatHistory'], user_name)
        # To get the token usage we need to call 'get_openai_callback'
        with get_openai_callback() as cb:
            out = chain.predict(user_name=user_name, email_type=email_type, emails=messages, chat_history=chat_history,
                                question=inputs['userMessage'], language=inputs['content']['lang'])
            REPLY_TO_SEND['usage'] = round(cb.total_tokens)

        # 5: Format message to dispaly in HTML
        final_answer = out.replace('\n', '<br>')
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = final_answer, False
        return REPLY_TO_SEND


def general_query(inputs, user_name):
    global REPLY_TO_SEND
    """
    1: Validate text
    2: Format Text and create a list of texts
    3: Check length of text
    4: Get LLM Chain and Run
    4: TODO Create Embeddings if text length in too large
    5: Format HTML Response and send
    """
    REPLY_TO_SEND["tabID"] = inputs['tabID']

    # 1: Checking if text is empty
    if len(inputs['content']['text']) == 0:
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "Something went wrong while detailing this site! Please try opening in a new tab.", True
        return REPLY_TO_SEND

    # 2: Removing unwanted characters and white spaces from text
    texts = []
    for line in inputs['content']['text'].splitlines():
        line = " ".join(line.split())
        line = line.strip()
        line = line.replace("\n", "")
        texts.append(line)

    num_words = 0
    for text in texts:
        words = text.split()
        num_words += len(words)

    # 3: Checking if text is too long
    if num_words >= 8000:
        # TODO Create embedings and proceed query (RetrievalQA)
        REPLY_TO_SEND['replay'], REPLY_TO_SEND[
            'isError'] = "I am sorry but this site is way to big for me to process :(", True
        return REPLY_TO_SEND
    else:
        # 4: LLM Chain and RUN
        chain = CreateChain(chat_llm).get_general_chain()
        # chat history
        chat_history = format_chat_history(inputs['chatHistory'], user_name)
        # To get the token usage we need to call 'get_openai_callback'
        with get_openai_callback() as cb:
            out = chain.predict(user_name=user_name, text=texts, chat_history=chat_history,
                                question=inputs['userMessage'], language=inputs['content']['lang'])
            REPLY_TO_SEND['usage'] = round(cb.total_tokens)

        # 5: Format message to dispaly in HTML
        final_answer = out.replace('\n', '<br>')
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = final_answer, False
        return REPLY_TO_SEND


def pdf_query(inputs, user_name, user_id):
    global REPLY_TO_SEND
    """
    1: Check if pdf already exist
        IF not exisit -> Create folder and save pdf and get vector_db
        ELSE -> call vector_db with folder path
    2: Create LLM Chain and Run
    3: Get page numbers
    4: Format HTML Response and send    
    """
    req_tab_id = inputs['tabID']

    REPLY_TO_SEND["tabID"] = req_tab_id
    vector_path = f"temp/{user_id+str(req_tab_id)}"
    base64_string = inputs['content']['pdf_b64']
    user_lang = inputs['content']['lang']
    user_lang_code = Lang(user_lang).pt1

    chat_history = format_chat_history(inputs['chatHistory'], user_name)

    # 1:
    if not os.path.isdir(vector_path):
        # Create folder and save pdf and get vector_db
        # validate 'base64_string'
        if base64_string == f"PDF data should exist at {req_tab_id}":
            REPLY_TO_SEND['replay'], REPLY_TO_SEND[
                'isError'] = "I lost the PDF file you uploaded!<br>Kindly clear this chat and try again.", True
            return REPLY_TO_SEND

        # We need to save the pdf as pdf file and create emeddings
        pdf_data = base64.b64decode(base64_string)
        # save pdf file
        os.makedirs(vector_path)
        with open(f'{vector_path}/data.pdf', "wb") as f:
            f.write(pdf_data)
        # Create and get vectors for the pdf
        vector_db, vector_lang = CreateEmbeddings(vector_path).get_pdf_vector_db()
    else:
        # if exist then asign that as DB for this call
        vector_db = FAISS.load_local(vector_path, embeddings)
        # get language from vectorDB
        with open(f"{vector_path}/doc_details.json") as f:
            vector_db_details = json.load(f)
        vector_lang = vector_db_details['doc_language']

    # Get user's query
    if vector_lang != user_lang_code or vector_lang != 'n/a':
        # User's input query is not in vectorDB's language, translate it - Translation will be usefull when querying vector DB
        try:
            translation = translate_text(vector_lang, inputs['userMessage'])
            user_query = translation['translatedText']
        except:
            user_query = inputs['userMessage']
    else:
        user_query = inputs['userMessage']

    # 2:
    qa_chain = CreateChain(chat_llm).get_pdf_chain(vector_db)
    # To get the token usage we need to call 'get_openai_callback'
    with get_openai_callback() as cb:
        out = qa_chain({"query": user_query, "user_name": user_name, "chat_history": chat_history, "question": user_query,
                        "language": user_lang})
        REPLY_TO_SEND['usage'] = round(cb.total_tokens)
    # 3: Extract the JSON object part from output
    json_matches = re.findall(r'\{(.*?)\}', out['result'])

    if json_matches == []:
        # The model did not out put any JSON object
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "I have a hard time understanding your message. Can you please send the same message in a different way?", True
        return REPLY_TO_SEND

    try:
        json_obj = '{'+json_matches[0]+'}'
        json_obj = json.loads(json_obj)
    except Exception as e:
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "I have a hard time understanding your message. Can you please send the same message in a different way?", True
        return REPLY_TO_SEND

    if "Answer" not in json_obj or "Show_Reference" not in json_obj:
        # Did not got the expected keys from model
        REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = "I have a hard time understanding your message. Can you please send the same message in a different way?", True
        return REPLY_TO_SEND

    answer = json_obj["Answer"]

    # validating Boolean in 'Show_Reference'
    if type(json_obj["Show_Reference"]) == bool:
        show_ref = json_obj["Show_Reference"]
    elif json_obj["Show_Reference"].lower() == "true":
        show_ref = True
    else:
        show_ref = False

    if len(out['source_documents']) == 0:
        show_ref = False

    # 4: HTML Formatting
    if show_ref == True:
        # getting page number for reference
        # the page indexing starts from 0 so add 1 to it
        page = f"<div class=\"refers\">Page:{int(out['source_documents'][0].metadata['page'])+1}</div>\n"
        final_answer = f"{answer}\n\nReference:\n{page}"
    else:
        final_answer = answer

    final_answer = final_answer.replace('\n', '<br>')
    REPLY_TO_SEND['replay'], REPLY_TO_SEND['isError'] = final_answer, False

    return REPLY_TO_SEND


def delete_embeddings(tabID, user_id):
    """
    Deletes the embeddings and files stored locally under the path tabID.

    Args:
        tabID (str): Tab ID from chrome.
        user_id (str): User's unique ID.

    Returns:
        None
    """
    # Folder names are different, YTVideo folder name is 'user_id+tabID+video_id' but PDF folder name is 'user_id+tabID'
    # but they both share the same folder_pattern as their beginning name which is 'user_id+tabID', so find any folder with that pattern and nuke it.
    folder_pattern = user_id+str(tabID)
    temp_dir='temp'

    #List all the directories
    dirs = os.listdir(temp_dir)

    for dir in dirs:
        if dir.startswith(folder_pattern) and os.path.isdir(os.path.join(temp_dir, dir)):
            folder_path = os.path.join(temp_dir, dir)
            # Delete Directory
            shutil.rmtree(folder_path)


def format_chat_history(chat_history: list, user_name: str):
    """
    Creates a chat history prompt with the given chat history (can be directly parsed into a chain).

    Args:
        chat_history (list): List of chat history in JSON format (e.g: {'botMsg': 'Previous message', 'isError': False, 'userMsg': 'Previous message'}).
        user_name (str): Name of the user.

    Notes:
        - In the given list of JSONs, if 'botMsg' is 'bot_loadin' (a.k.a message is loading) or 'isError' is 'True' that message will not be included in the prompt.
        - If chat history is empty, then it returns an empty string.
        - First 3000 words are truncated if chat history >= 6000 words.

    Returns:
        str: Formatted chat history with prompt.
    """
    chats = []
    for chat in chat_history:
        if chat['botMsg'] != "bot_loadin" and not chat['isError']:
            # if message is not loading or not error create a list of messages
            if '<br>' in chat['botMsg'] or '<div>' in chat['botMsg']:
                # replace br tags
                chat['botMsg'] = re.sub(r'<br>', '', chat['botMsg'])
                # remove div tags and its contents
                chat['botMsg'] = re.sub(
                    r'<div.*?>.*?</div>', '', chat['botMsg'])
                # Remove "Reference(s):" line
                chat['botMsg'] = re.sub(r'Reference\(s\):', '', chat['botMsg'])

            chats.append(str(f'{user_name}: {chat["userMsg"]}'))
            chats.append(str(f'You: {chat["botMsg"]}'))

    if len(chats) == 0:
        return ""

    total_words = 0
    for message in chats:
        words = message.split()
        total_words += len(words)

    if total_words >= 6000:
        # Chat history is way too long, truncate very earlier convos
        word_count = 0
        for i, message in enumerate(chats):
            # re count words
            words = message.split()
            word_count += len(words)

            if word_count >= 3000:
                # removing first 3000 words from history
                del chats[:i]
                break

        messages = '\n'.join(chats)
        history_prompt = f"""
            You also have the following list of previous conversations between you and {user_name}:
            (Some very early conversations have been deleted as they make the list way too long.)
            {messages}
        """
    else:
        messages = '\n'.join(chats)
        history_prompt = f"""
        You also have the following list of previous conversations between you and {user_name}:
            {messages}
        """

    return history_prompt


def translate_text(target: str, text: str) -> dict:
    """Translates text into the target language.

    Target must be an ISO 639-1 language code.
    """

    translate_client = translate.Client()

    if isinstance(text, bytes):
        text = text.decode("utf-8")

    result = translate_client.translate(text, target_language=target)

    return result
