export interface Hairstyle {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  gender: 'Male' | 'Female' | 'Unisex';
  suitableFaceShapes: FaceShape[];
}

export type Gender = 'Male' | 'Female';

export type FaceShape = 'Oval' | 'Round' | 'Square' | 'Heart' | 'Long';
