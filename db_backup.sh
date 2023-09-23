mongodump -u admin -p password --authenticationDatabase admin --db QueryMate --out /home/pranav/mongo_backups_to_cloud&&
rclone copy /home/pranav/mongo_backups_to_cloud g-drive-backups:QM_Backup/