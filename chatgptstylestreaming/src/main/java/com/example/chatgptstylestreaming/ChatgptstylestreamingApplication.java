package com.example.chatgptstylestreaming;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ChatgptstylestreamingApplication {

	public static void main(String[] args) {

		// Load .env file
		Dotenv dotenv = Dotenv.configure()
				.ignoreIfMissing()
				.load();

		// Set environment variables from .env file
		dotenv.entries().forEach(entry -> {
			System.setProperty(entry.getKey(), entry.getValue());
		});

		String apiKey = dotenv.get("OPEN_ROUTER_API_KEY");

		System.out.println(
				"API Key Loaded: " +
						(apiKey != null && !apiKey.isBlank())
		);

		SpringApplication.run(ChatgptstylestreamingApplication.class, args);
	}

}
