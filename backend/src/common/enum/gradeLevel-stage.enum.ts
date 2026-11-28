import { registerEnumType } from '@nestjs/graphql';

export enum GradeLevelStage {
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
}

registerEnumType(GradeLevelStage, {
  name: 'gradeLevelStage',
});
