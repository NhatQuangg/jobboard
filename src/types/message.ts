export interface Message {
    messageID: number;
    content: string;
    sentAt: string;
    senderID: number;
    receiverID: number;
    isRead: boolean;
}