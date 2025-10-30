import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: 
  [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGODB_URI!,
    {
      onConnectionCreate : (con) => 
      { 
        console.log(con);
      }
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

//mongodb+srv://nahupazoss:hola123@cluster0.wvx8ks0.mongodb.net/?appName=Cluster0