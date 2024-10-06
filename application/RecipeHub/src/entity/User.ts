import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity({name: 'Registered_User'})
export class Registered_User {

    @PrimaryGeneratedColumn()
    user_ID: number

    @Column({
        length: 45
    })
    first_name: string

    @Column({
        length: 45
    })
    last_name: string

    @Column({
        length: 45
    })
    username: string

    @Column({
        length: 45
    })
    password: string

    @Column({
        length: 45
    })
    email: string

}
