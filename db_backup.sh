mongodump -u admin -p password --authenticationDatabase admin --db BrowserAI --out /home/pranav/mongo_backups_to_cloud&&
rclone copy /home/pranav/mongo_backups_to_cloud g-drive-backups:B_AI_Backup/