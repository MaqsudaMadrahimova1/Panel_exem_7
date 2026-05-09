import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../../students/entities/student.entity';
import { Group } from '../../groups/entities/group.entity';
import { ApiProperty } from '@nestjs/swagger';

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
}

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: '2024-01-15' })
  @Column({ type: 'date' })
  date!: string;

  @ApiProperty({ enum: AttendanceStatus, default: AttendanceStatus.PRESENT })
  @Column({ type: 'enum', enum: AttendanceStatus, default: AttendanceStatus.PRESENT })
  status!: AttendanceStatus;

  @ApiProperty({ example: false })
  @Column({ default: false })
  isPresent!: boolean;

  @ManyToOne(() => Student, (student) => student.attendances, { onDelete: 'CASCADE' })
  student!: Student;

  @ManyToOne(() => Group, { onDelete: 'CASCADE' })
  group!: Group;

  @CreateDateColumn()
  createdAt!: Date;
}
