package com.example.LLMIntegration;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class SummarizeService {

    private final ChatClient chatClient;
    private SummarizeService(ChatClient.Builder builder){
        this.chatClient = builder.build();
    }
    public String summarize(String ticket){
      String output = chatClient.prompt()
              .user("Summarize this support tickets in 2 lines : \n\n" + ticket)
              .call()
              .content();

      return output;
    }
}
