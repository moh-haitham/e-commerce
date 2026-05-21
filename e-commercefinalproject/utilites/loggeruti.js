const {
  creatLogger,
  format,
  transports,
  createLogger,
  level,
} = require('winston');
exports.logger = createLogger({
  level: process.env.NODE_ENV === 'development' ? 'debug' : 'info',
  format: format.combine(
    format.timestamp({ format: 'DD-MM-YY HH:mm:ss ' }),
    format.errors({ stack: true }),
    format.printf(({ timestamp, level, message, stack }) => {
      return `${timestamp} |${level.toUpperCase()}|${message} ${stack ? `\n${stack}` : ''}`;
    }),
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: 'logs/error.log', level: 'error' }),
    new transports.File({ filename: 'logs/combined.log' }),
  ],
});
