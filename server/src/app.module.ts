import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsuarioModule } from './usuario/usuario.module';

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
    UsuarioModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

//mongo cloud
//mongodb+srv://nahupazoss:hola123@cluster0.wvx8ks0.mongodb.net/?appName=Cluster0
//ip 190.49.87.250/32 (si se reinicia modem chequear)
