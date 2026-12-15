# ChatGPT Style Streaming

A Spring Boot application that provides a ChatGPT-style streaming chat API using Spring AI and OpenRouter.

## Features

- 🚀 Real-time streaming chat responses
- 💬 Conversation history management
- 🎭 Customizable AI personality (default: sarcastic responses)
- 🔄 Cross-Origin Resource Sharing (CORS) enabled
- 🔐 Secure API key management via environment variables

## Prerequisites

- Java 21 or higher
- Maven 3.6 or higher
- OpenRouter API key

## Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd chatgptstylestreaming
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit the `.env` file and add your OpenRouter API key:

```env
OPEN_ROUTER_API_KEY=your_actual_api_key_here
```

**Important:** Never commit your `.env` file to version control. It's already included in `.gitignore`.

### 3. Build the Project

```bash
./mvnw clean install
```

Or on Windows:

```bash
mvnw.cmd clean install
```

### 4. Run the Application

```bash
./mvnw spring-boot:run
```

Or on Windows:

```bash
mvnw.cmd spring-boot:run
```

The application will start on `http://localhost:8080`

You should see:
```
API Key Loaded: true
Tomcat started on port 8080 (http) with context path '/'
```

## API Usage

### Chat Endpoint

**Endpoint:** `POST /api/chat`

**Content-Type:** `text/plain`

**Request Body:** Your message as plain text

**Response:** Streaming text response (Server-Sent Events)

### Example Usage

#### Using cURL

```bash
curl -X POST http://localhost:8080/api/chat \
  -H "Content-Type: text/plain" \
  -d "Tell me a joke"
```

#### Using JavaScript (Fetch API)

```javascript
async function chat(message) {
  const response = await fetch('http://localhost:8080/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain',
    },
    body: message
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    
    const chunk = decoder.decode(value);
    console.log(chunk); // Process each chunk as it arrives
  }
}

chat("Hello, how are you?");
```

#### Using Postman

1. Create a new POST request
2. URL: `http://localhost:8080/api/chat`
3. Headers: `Content-Type: text/plain`
4. Body: Select "raw" and enter your message
5. Send the request

## Configuration

### Application Properties

Located in `src/main/resources/application.properties`:

```properties
spring.application.name=chatgptstylestreaming
spring.ai.openai.base-url=https://openrouter.ai/api/v1
spring.ai.openai.api-key=${OPEN_ROUTER_API_KEY}
spring.ai.openai.chat.model=meta/muse-ember-1.1:free
```

### Customize AI Model

To use a different model, update the `spring.ai.openai.chat.model` property in `application.properties`. Available models can be found at [OpenRouter Models](https://openrouter.ai/docs#models).

### Customize AI Personality

Edit the `SYSTEM_PROMPT` in `ChatService.java`:

```java
private static final String SYSTEM_PROMPT = """
    You are a helpful AI assistant.
""";
```

### Change Server Port

Add to `application.properties`:

```properties
server.port=8081
```

## Project Structure

```
chatgptstylestreaming/
├── src/
│   ├── main/
│   │   ├── java/com/example/chatgptstylestreaming/
│   │   │   ├── ChatgptstylestreamingApplication.java  # Main application
│   │   │   ├── ChatController.java                    # REST controller
│   │   │   └── ChatService.java                       # Chat service logic
│   │   └── resources/
│   │       └── application.properties                  # Configuration
│   └── test/
├── .env                 # Environment variables (not committed)
├── .env.example        # Template for environment variables
├── .gitignore          # Git ignore rules
├── pom.xml            # Maven dependencies
└── README.md          # This file
```

## Dependencies

- **Spring Boot 4.2.0** - Application framework
- **Spring Boot Starter WebMVC** - Web layer
- **Spring AI Starter Model OpenAI 2.1.0** - AI integration
- **Dotenv Java 3.0.0** - Environment variable management
- **Project Reactor** - Reactive streaming

## How It Works

1. **Environment Loading**: On startup, the application loads environment variables from `.env` file using dotenv-java
2. **API Key Validation**: Checks if the OpenRouter API key is loaded
3. **Request Processing**: When a chat request arrives, it's added to the conversation history
4. **Streaming Response**: The service streams the AI response back to the client in real-time
5. **History Management**: Both user messages and AI responses are stored in memory for context

## Troubleshooting

### Port Already in Use

If you see: `Web server failed to start. Port 8080 was already in use.`

**Solution 1:** Stop the existing process
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <process_id> /F

# Linux/Mac
lsof -i :8080
kill -9 <process_id>
```

**Solution 2:** Use a different port in `application.properties`

### API Key Not Loaded

If you see: `API Key Loaded: false`

**Check:**
1. `.env` file exists in the project root
2. `.env` file contains `OPEN_ROUTER_API_KEY=your_key`
3. No extra spaces or quotes around the key

### Compilation Errors

If Maven can't compile:

```bash
# Clean build
./mvnw clean compile

# If clean fails (file locks on Windows)
./mvnw compile
```

## Development

### Running Tests

```bash
./mvnw test
```

### Building for Production

```bash
./mvnw clean package
java -jar target/chatgptstylestreaming-0.0.1-SNAPSHOT.jar
```

## Security Notes

⚠️ **Important Security Considerations:**

1. **Never commit `.env` file** - It contains sensitive API keys
2. **Use environment variables in production** - Don't rely on `.env` files in production environments
3. **Rotate API keys regularly** - Especially if they're exposed
4. **Enable authentication** - This demo doesn't include authentication; add it for production use
5. **Rate limiting** - Implement rate limiting to prevent API abuse
6. **CORS configuration** - Review and restrict CORS in production (`@CrossOrigin` is wide open in this demo)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is provided as-is for educational and development purposes.

## Support

For issues and questions:
- Check the [troubleshooting section](#troubleshooting)
- Review Spring AI documentation: https://docs.spring.io/spring-ai/reference/
- OpenRouter documentation: https://openrouter.ai/docs

---

**Built with ❤️ using Spring Boot and Spring AI**
