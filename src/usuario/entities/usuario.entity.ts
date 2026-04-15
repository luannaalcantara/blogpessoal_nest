import { IsEmail, IsNotEmpty, MinLength } from "class-validator"
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm"
import { Postagem } from "../../postagem/entities/postagem.entity"
import { ApiProperty } from "@nestjs/swagger"

@Entity({name: "tb_usuarios"})
export class Usuario {

   
    @PrimaryGeneratedColumn() 
    @ApiProperty ()
    id!: number

    @IsNotEmpty()
    @Column({length: 255, nullable: false}) 
    @ApiProperty ()
    nome!: string

    @IsEmail()
    @IsNotEmpty()
    @Column({length: 255, nullable: false })
    @ApiProperty({example: "luannafalcantara@gmail.com"}) 
    usuario!: string

    @MinLength(8) // a senha precisa ter no minimo 8 digitos
    @IsNotEmpty()
    @Column({length: 255, nullable: false }) 
    @ApiProperty ()
    senha!: string

    @ApiProperty ()
    @Column({length: 5000 }) 
    foto!: string


    @OneToMany(() => Postagem, (postagem) => postagem.usuario)
    postagem!: Postagem[]

}