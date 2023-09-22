#!/bin/bash

BACKUP_DIR="/mongo_backups_to_cloud"
MONGO_URI="mongodb://admin:***@localhost:27017/QueryMate?authSource=admin"
GOOGLE_DRIVE_REMOTE="g-drive-backups"
BACKUP_FILE="$BACKUP_DIR/querymate_backup.tar.gz"

mongodump --uri=$MONGO_URI --out="$BACKUP_DIR"

rclone copy "$BACKUP_FILE" "$GOOGLE_DRIVE_REMOTE:/QM_Backup/querymate_backup.tar.gz"