from langchain import LLMChain
from langchain.prompts import PromptTemplate
from langchain.chains import RetrievalQA
# <- Has custome changes in base.py line 121
from langchain.prompts import PromptTemplate
from langchain.chains.summarize import load_summarize_chain
from langchain.document_loaders import YoutubeLoader

import prompts


class CreateChain(object):
    def __init__(self, llm) -> None:
        self.llm = llm

    def get_yt_chain(self, vector_db):
        PROMPT = PromptTemplate(
            template=prompts.get_yt_prompt(), input_variables=["user_name", "video_title", "context", "chat_history", "question", "language"]
        )

        chain_type_kwargs = {"prompt": PROMPT}
        """NOTE This QA chain has custom changes from the original -> chain/retrieval_qa/base.py line 121
            Refer to PR -> https://github.com/hwchase17/langchain/pull/3425 not merged yet!
        """
        qa = RetrievalQA.from_chain_type(llm=self.llm, chain_type="stuff", retriever=vector_db.as_retriever(
            k=5), chain_type_kwargs=chain_type_kwargs, return_source_documents=True)

        #out = qa.run(query=query)
        return qa

    def get_yt_summary(self, vid_id, language):
        loader = YoutubeLoader.from_youtube_url(
            f"https://www.youtube.com/watch?v={vid_id}")
        documents = loader.load_and_split()
        map_prompt = PromptTemplate(
            template=prompts.get_yt_map_prompt(), input_variables=["text"])
        combine_prompt = PromptTemplate(
            template=prompts.get_yt_combine_prompt(), input_variables=["text", "language"])
        chain = load_summarize_chain(llm=self.llm, chain_type="map_reduce", return_intermediate_steps=False,
                                     map_prompt=map_prompt, combine_prompt=combine_prompt, verbose=False)
        out = chain({"input_documents": documents, "language": language})
        return out['output_text']

    def get_gmail_chain(self):
        PROMPT = PromptTemplate(
            template=prompts.get_gmail_prompt(), input_variables=["user_name", "email_type", "emails", "chat_history", "question", "language"]
        )

        gm_chain = LLMChain(llm=self.llm, prompt=PROMPT)
        return gm_chain

    def get_general_chain(self):
        PROMT = PromptTemplate(
            template=prompts.get_general_prompt(), input_variables=["user_name", "text", "chat_history", "question", "language"]
        )
        general_chain = LLMChain(llm=self.llm, prompt=PROMT)
        return general_chain

    def get_pdf_chain(self, vector_db):
        PROMPT = PromptTemplate(
            template=prompts.get_pdf_prompt(), input_variables=["user_name", "context", "chat_history", "question", "language"]
        )

        chain_type_kwargs = {"prompt": PROMPT}

        qa = RetrievalQA.from_chain_type(llm=self.llm, chain_type="stuff", retriever=vector_db.as_retriever(
            k=5), chain_type_kwargs=chain_type_kwargs, return_source_documents=True)

        return qa
