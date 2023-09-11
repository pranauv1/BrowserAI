from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.docstore.document import Document
from langchain.vectorstores import Chroma
from langchain.embeddings.openai import OpenAIEmbeddings

from langchain.document_loaders import PyPDFLoader
import os
from dotenv import load_dotenv
import json
from datetime import datetime
from google.cloud import translate_v2 as translate

from chromadb.config import Settings

load_dotenv()
OPENAI_API = os.getenv("OPENAI_KEY")

# Default Chunk size for cc documents
CHUNK_SIZE = 1000
CHUNK_OVERLAP = 30


class CreateEmbeddings(object):
    """
    Creates embeddings to the given content (YouTube CC or PDF Files).

    Args:
        vector_path (str): Path to the vector DB.
    """

    def __init__(self, vector_path) -> None:
        self.vector_path = vector_path

    def get_YT_docs(self, yt_cc):
        """
        Given YouTube CC, creates Document with time_stamps being metadata.

        Args:
            yt_cc (list): a list of dictionaries containing the 'text', 'start' and 'duration' keys.

        Returns:
            list: List of Documents.
        """
        # CREATING THE TIMESTAMPS

        # 1: Manual chunking with timestamps
        # Getting timestamps first based in ChunkSize
        cap = ''
        char_counter = 0
        time_stamp_list = [0.0]
        for caption in yt_cc:
            # assigning all captions to 'cap'
            cap += f"{caption['text']} [time_stamp={round(caption['start'], 2)}]\n"
            # keep counting characters in caption
            char_counter += len(caption['text'])

            # if count exceeds 'CHUNK_SIZE - CHUNK_OVERLAP' then reset counter
            if char_counter >= CHUNK_SIZE - CHUNK_OVERLAP:
                char_counter = 0
                # and append timestamp to list
                time_stamp = caption['start'] + caption['duration']
                time_stamp = round(time_stamp, 2)
                time_stamp_list.append(time_stamp)

        """
        The possibility of last timestamp from captions being appended to 'time_stamp_list' is really low (cause of the loop method above),
        So we will check for last time stamp on 'time_stamp_list'...
        if it does not matches with yt_cc[-1](a.k.a 'last_time_stamp') then append that value to 'time_stamp_list'
        """
        last_time_stamp = yt_cc[-1]['start'] + yt_cc[-1]['duration']
        last_time_stamp = round(last_time_stamp, 2)
        if time_stamp_list[-1] != last_time_stamp:
            time_stamp_list.append(last_time_stamp)

        # CREATING THE DOCS
        # Chunk those CC now
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=CHUNK_SIZE, chunk_overlap=CHUNK_OVERLAP)
        texts = text_splitter.split_text(cap)

        # 2: Creating documents out of cc with timestamps being meta data
        counter = 0
        documents_final = []

        # create documents and append to list
        for text in texts:
            counter += 1
            # if counter exceeds time_stamp_list length then break the loop
            if counter > len(time_stamp_list)-1:
                break
            new_doc = Document(page_content=text, metadata={
                               "start_time": f"{time_stamp_list[counter-1]}", "end_time": f"{time_stamp_list[counter]}"})
            documents_final.append(new_doc)
        return documents_final

    def get_pdf_vector_db(self):
        """
        Creates Chroma vector DB for the PDF file under the given 'vector_path' (DB will be persisted).
        IMPORTANT: The PDF file must exist under 'vector_path' as 'data.pdf'.

        Returns:
            Chroma: Chroma vector DB.
            str: Language of the PDF file.
        """
        loader = PyPDFLoader(f"{self.vector_path}/data.pdf")
        pages = loader.load_and_split()
        # Detect language of PDF
        first_few_words = pages[0].page_content[:20]
        
        try:
            pdf_lang = detect_language(first_few_words)
        except:
            pdf_lang = 'n/a'

        # Create a Json file containing doc detials
        doc_details = {"doc_language": pdf_lang, "doc_count": len(
            pages), "created_at": datetime.now().strftime("%d/%m/%Y %H:%M:%S")}

        with open(f"{self.vector_path}/doc_details.json", "w") as f:
            json.dump(doc_details, f)

        # Create Embeddings
        embeddings = OpenAIEmbeddings(openai_api_key=OPENAI_API)
        vector_db = Chroma.from_documents(
            pages, embeddings, persist_directory=self.vector_path, client_settings=Settings(allow_reset=True))

        # presiting the vectorDB
        vector_db.persist()
        return vector_db, pdf_lang

    def get_vector_db(self, docs: list, doc_language: str):
        """
        Creates Chroma vector DB under the given 'vector_path' (DB will be persisted).

        Args:
            docs (list): List of Documents.
            doc_language (str): Language of the Document.

        Returns:
            Chroma: Chroma vector DB.
        """

        embeddings = OpenAIEmbeddings(openai_api_key=OPENAI_API)
        """
        Will create persistant DB with path being the 'vector_path', so that we don't have to create the embeddings on every calls to the Query API.
        P.S -> On chrome browser window close, the API will recieve a delete call with 'chrome_tab_id', so on that call we can delete the DB based on provided TAB_ID.
        """
        os.makedirs(self.vector_path)
        # Create a Json file containing doc detials
        doc_details = {"doc_language": doc_language, "doc_count": len(
            docs), "created_at": datetime.now().strftime("%d/%m/%Y %H:%M:%S")}

        with open(f"{self.vector_path}/doc_details.json", "w") as f:
            json.dump(doc_details, f)

        # initializing vector db
        vector_db = Chroma.from_documents(
            docs, embeddings, persist_directory=self.vector_path, client_settings=Settings(allow_reset=True))

        # presiting the vectorDB
        vector_db.persist()
        return vector_db


def detect_language(text: str) -> dict:
    """Detects the text's language."""

    translate_client = translate.Client()

    # Text can also be a sequence of strings, in which case this method
    # will return a sequence of results for each text.
    result = translate_client.detect_language(text)

    return result['language']
