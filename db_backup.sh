#!/bin/bash

BACKUP_DIR="/db_backup"
MONGO_URI="mongodb://admin:password@localhost:27017/QueryMate?authSource=admin"
GOOGLE_DRIVE_REMOTE=""
BACKUP_FILE="$BACKUP_DIR/querymate_backup.tar.gz"

mongodump --uri=$MONGO_URI --out="$BACKUP_DIR"

rclone copy "$BACKUP_FILE" "$GOOGLE_DRIVE_REMOTE:/qm_backup/querymate_backup.tar.gz"