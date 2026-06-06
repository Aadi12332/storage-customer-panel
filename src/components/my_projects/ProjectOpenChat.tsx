import { mockChatData } from "@/data/mockData";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ProjectOpenChat = () => {
  const data = mockChatData;

  return (
    <div className="flex flex-col h-full md:space-y-8 space-y-4 md:p-6 p-4 bg-white rounded-[10px]">
      {/* Header */}
      <div className="md:space-y-4 space-y-2 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-(--text-color-black) md:text-lg text-base font-normal">
            Project ID -
          </span>
          <span className="text-gray-900 md:text-lg text-base font-normal">
            {data.id}
          </span>
        </div>
        <h3 className="text-gray-900 md:text-lg text-base font-bold">
          Chat with {data.leadName} (Project Lead)
        </h3>
        <p className="text-gray-500 text-sm">
          {data.id} . {data.buildingType}
        </p>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto space-y-6 py-2 min-h-[400px]">
        {data.messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex flex-col w-full",
              message.isMe ? "items-end" : "items-start"
            )}
          >
            <div
              className={cn(
                "rounded-xl p-4 space-y-2 w-[90%] max-w-2/3",
                message.isMe
                  ? "bg-[#2563EB] text-white"
                  : "bg-gray-100 text-gray-900"
              )}
            >
              <p className="text-xs font-bold">{message.sender}</p>
              <p className="text-sm">{message.content}</p>
              <p
                className={cn(
                  "text-[10px]",
                  message.isMe ? "text-blue-100" : "text-gray-500"
                )}
              >
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="pt-4 px-1 border-t border-gray-100 flex flex-wrap gap-4 items-center">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Type your message..."
            className="w-full min-w-[200px] border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <Button className="bg-[linear-gradient(90deg,#2563EB_0%,#4F46E5_100%)] hover:bg-blue-700 text-white rounded-lg flex items-center md:gap-2 gap-1 md:px-6 px-3 py-3 h-auto">
          <Send className="w-4 h-4" />
          <span className="hidden md:block">Send</span>
        </Button>
      </div>
    </div>
  );
};

export default ProjectOpenChat;
