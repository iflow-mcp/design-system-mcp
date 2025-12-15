#!/usr/bin/env node

/**
 * STDIO entry point for Design System MCP Server
 * This script starts the MCP server in STDIO mode for integration with Cursor IDE
 */

import { StdioTransport } from './mcp/transport/stdio-transport.js';
import logger from './utils/logger.js';

// Get API key from environment variable
const apiKey = process.env.API_KEY || process.env.MCP_API_KEY;

// Create and start STDIO transport
const transport = new StdioTransport(apiKey);

// Handle graceful shutdown
process.on('SIGINT', () => {
  logger.info('Received SIGINT, shutting down gracefully');
  transport.stop();
  process.exit(0);
});

process.on('SIGTERM', () => {
  logger.info('Received SIGTERM, shutting down gracefully');
  transport.stop();
  process.exit(0);
});

// Start the transport
transport.start();

logger.info('Design System MCP Server started in STDIO mode');