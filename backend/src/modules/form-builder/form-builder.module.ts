import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FormDefinition, FormSubmission } from './form-definition.entity';
import { FormBuilderController } from './form-builder.controller';

@Module({
  imports: [TypeOrmModule.forFeature([FormDefinition, FormSubmission])],
  controllers: [FormBuilderController],
})
export class FormBuilderModule {}
