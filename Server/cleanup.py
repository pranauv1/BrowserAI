#!/usr/bin/env python

import os
import shutil
from datetime import datetime, timedelta

FOLDER_PATH = "/app/temp/"
EXPIRATION_TIME = 4


def cleanup_folder(folder_path, hours):
    """
       Deletes any files or folders under the given folder path that are older than the given hours.

       Args:
       folder_path (str): The path to the folder where temporary files or folders are stored.
       hours (int): The number of hours to keep the files or the folders for.

       Returns:
       None
    """
    current_time = datetime.now()
    for root, dirs, files in os.walk(folder_path):
        for file_name in files:
            file_full_path = os.path.join(root, file_name)
            file_creation_time = datetime.fromtimestamp(
                os.path.getctime(file_full_path))
            if current_time - file_creation_time > timedelta(hours=hours):
                os.remove(file_full_path)

        for folder_name in dirs:
            folder_full_path = os.path.join(root, folder_name)
            folder_creation_time = datetime.fromtimestamp(
                os.path.getctime(folder_full_path))
            if current_time - folder_creation_time > timedelta(hours=hours):
                shutil.rmtree(folder_full_path)

    with open('/var/log/cleanup.log', 'a') as log_file:
        log_file.write(f"Cleanup script executed at {current_time}\n")

if __name__ == "__main__":
    cleanup_folder(FOLDER_PATH, EXPIRATION_TIME)
