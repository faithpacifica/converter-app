import { Injectable } from '@nestjs/common';

type InputData = {
  full_name?: string;
  location?: string;
  phone_number?: string;
};

@Injectable()
export class ConverterService {
  convert(data: InputData) {
    return {
      name: data.full_name ?? 'No name',
      city: data.location ?? 'No city',
      phone: data.phone_number ?? 'No phone',
    };
  }
}
