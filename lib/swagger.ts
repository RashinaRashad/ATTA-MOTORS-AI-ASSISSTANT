import { createSwaggerSpec } from "next-swagger-doc";

export function getApiDocs() {
  const spec = createSwaggerSpec({
    apiFolder: "app/api",
    definition: {
      openapi: "3.0.0",
      info: {
        title: "ATTA Motors AI Assistant API",
        version: "1.0.0",
        description:
          "REST API powering the ATTA Motors AI chatbot. Handles conversations, car inventory lookups, and lead capture via Resend email notifications.",
        contact: {
          name: "ATTA Motors Development",
          email: "dev@attamotors.com",
        },
      },
      servers: [
        {
          url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
          description: "Application server",
        },
      ],
      tags: [
        { name: "Chat", description: "Conversation management endpoints" },
        { name: "Cars", description: "Vehicle inventory endpoints" },
      ],
      components: {
        schemas: {
          ChatRequest: {
            type: "object",
            required: ["message", "sessionId"],
            properties: {
              message: {
                type: "string",
                description: "The user's message text",
                example: "Do you have any Toyota cars available under 3 million PKR?",
              },
              chatId: {
                type: "string",
                format: "uuid",
                description: "Existing chat ID to continue a conversation (omit for new chat)",
              },
              sessionId: {
                type: "string",
                description: "Browser-generated UUID identifying this visitor's session",
                example: "550e8400-e29b-41d4-a716-446655440000",
              },
            },
          },
          ChatResponse: {
            type: "object",
            properties: {
              chatId: { type: "string", format: "uuid" },
              messageId: { type: "string", format: "uuid" },
              reply: { type: "string", description: "AI assistant's text response" },
              cars: {
                type: "array",
                items: { $ref: "#/components/schemas/Car" },
                description: "Car listings referenced by the AI (empty if none)",
              },
              contactDetected: {
                type: "boolean",
                description: "True if the user shared contact info and an email was sent to the dealership",
              },
            },
          },
          Car: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              make: { type: "string", example: "Toyota" },
              model: { type: "string", example: "Camry" },
              year: { type: "integer", example: 2022 },
              price: { type: "number", example: 2850000 },
              status: { type: "string", enum: ["available", "sold", "reserved"] },
              imageUrl: { type: "string", format: "uri" },
              description: { type: "string" },
            },
          },
          Error: {
            type: "object",
            properties: {
              error: { type: "string" },
              details: { type: "string" },
            },
          },
        },
      },
    },
  });
  return spec;
}
