import { Body, Controller, Get, Param, Post, Query , Req, Res} from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("hello-world")
  getHelloWorld(): string {
    return this.appService.getHelloWorld();
  }

  @Post("query-hello")
  createHelloWorld(@Query('userName') userName: string): string {
    return this.appService.sayHelloToUser(userName);
  }

  //Using Path Param example
  @Post("path-hello/:userName")
  sayHello(@Param('userName') userName: string): string {
    return this.appService.sayHelloToUser(userName);
  }

  //Using Body Param example
  @Post("create-user")
  createUser(@Body() body, @Req() req, @Res() res): string {
    return res.status(201).send({
      message: 'User created successfully',
      user: body
    });
    //return this.appService.sayHelloToUser(body.name);
  }
}
