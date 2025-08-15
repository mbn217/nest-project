import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  
  getHello(): string {
    return 'Hello World!!!!';
  }

  getHelloWorld(): string {
    return 'Hello World!!!!';
  }

  sayHelloToUser(userName: string): string {
    return 'Hello : ' + userName;
  }
}
