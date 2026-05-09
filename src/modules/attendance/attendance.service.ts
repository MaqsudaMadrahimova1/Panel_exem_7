import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance, AttendanceStatus } from './entities/attendance.entity';
import { Student } from '../students/entities/student.entity';
import { Group } from '../groups/entities/group.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepo: Repository<Attendance>,
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
    @InjectRepository(Group)
    private readonly groupRepo: Repository<Group>,
  ) {}

  async create(createAttendanceDto: CreateAttendanceDto) {
    const { studentId, groupId, status, date } = createAttendanceDto;

    const student = await this.studentRepo.findOneBy({ id: studentId });
    if (!student) throw new NotFoundException(`ID ${studentId} bo'lgan o'quvchi topilmadi`);

    const group = await this.groupRepo.findOneBy({ id: groupId });
    if (!group) throw new NotFoundException(`ID ${groupId} bo'lgan guruh topilmadi`);

    // Davomat olinganda balansdan pul yechish
    if (status === AttendanceStatus.PRESENT) {
      const groupPrice = (group as any).price || 0;
      const lessonPrice = Number(groupPrice) / 12;
      student.balance = Number(student.balance) - lessonPrice;
      await this.studentRepo.save(student);
    }

    const attendance = this.attendanceRepo.create({
      status,
      isPresent: status === AttendanceStatus.PRESENT,
      date: date ? new Date(date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      student: { id: studentId } as any,
      group: { id: groupId } as any,
    });

    return await this.attendanceRepo.save(attendance);
  }

  async findAll() {
    return await this.attendanceRepo.find({
      relations: ['student', 'group'],
      order: { id: 'DESC' },
    });
  }

  async findByStudent(studentId: number) {
    return await this.attendanceRepo.find({
      where: { student: { id: studentId } },
      relations: ['group'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const attendance = await this.attendanceRepo.findOne({
      where: { id },
      relations: ['student', 'group'],
    });
    if (!attendance) throw new NotFoundException(`ID ${id} bo'lgan davomat topilmadi`);
    return attendance;
  }

  async update(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    const updateData: any = { ...updateAttendanceDto };
    if (updateData.date) {
      updateData.date = new Date(updateData.date).toISOString().split('T')[0];
    }
    if (updateData.status !== undefined) {
      updateData.isPresent = updateData.status === AttendanceStatus.PRESENT;
    }
    await this.attendanceRepo.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: number) {
    const attendance = await this.findOne(id);
    return await this.attendanceRepo.remove(attendance);
  }
}
