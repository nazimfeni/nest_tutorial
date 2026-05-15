import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return 'Hello Nazim!';
  }

  @Get('about')
  getAbout(): string {
    return 'This is the About page!';
  }

  @Get('contact')
  getContact(): string {
    return 'This is the Contact page!';
  }

  @Get('help')
  getHelp(): string {
    return 'This is the Help page!';
  }
}
