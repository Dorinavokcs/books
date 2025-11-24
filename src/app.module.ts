import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookModule } from './book/book.module';
import { PrismaModule } from 'nestjs-prisma';
import { BookController } from './book/book.controller';
import { BookService } from './book/book.service';

@Module({
  imports: [BookModule, PrismaModule, PrismaModule.forRoot({isGlobal:true})],
  controllers: [AppController,BookController],
  providers: [AppService,BookService],
})
export class AppModule {}
