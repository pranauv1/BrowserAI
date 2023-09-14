"""
Deletes all unverified users whos accounts are older than 24 hours.
"""

import pymongo
from datetime import datetime, timedelta

HOST_MACHINE_IP = "172.25.112.1"

mongo_uri = f"mongodb://admin:password@{HOST_MACHINE_IP}:27017/QueryMate?authSource=admin"

client = pymongo.MongoClient(mongo_uri)
db = client.get_database()
users = db.users

# calculate cutoff time
cutoff_time = datetime.utcnow() - timedelta(hours=24)
# query for deletable users
query = {"email_verified": False, "date_created": {"$lt": cutoff_time}}

# delete users
deleted_count = users.delete_many(query)
#print(f"Deleted {deleted_count.deleted_count} users.")