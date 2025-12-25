import { Module } from '@nestjs/common';
import { RedmineService } from './redmine.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [RedmineService],
  exports: [RedmineService],
})
export class RedmineModule {}
