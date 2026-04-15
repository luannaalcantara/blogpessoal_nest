import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // configuração da aplicação nest, cria a aplicação

  const config = new DocumentBuilder()
  .setTitle('Blog Pessoal')
  .setDescription('Projeto Blog Pessoal')
  .setContact("Luanna Alcântara","https://github.com/luannaalcantara","luannafalcanta@gmail.com")
  .setVersion('1.0')
  .addBearerAuth()
  .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/swagger', app, document);

process.env.TZ = '-03:00';    //mudar a variavel que seria o fusio horario dos eua

app.useGlobalPipes(new ValidationPipe); // config de alidaçao de dados de entrada

app.enableCors(); // config de cors para permitir requisições de outras origens

  await app.listen(process.env.PORT ?? 4000);  // execução da aplicação nest, configuração da porta
}
bootstrap();
