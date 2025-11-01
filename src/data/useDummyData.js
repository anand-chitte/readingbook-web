import { faker } from '@faker-js/faker';

const createCommonEntity = (id) => ({
  id: id,
  name: faker.company.name(),
  createdAt: faker.date.past({ years: 1 }).toLocaleDateString('en-US'),
  status: faker.helpers.arrayElement(['Active', 'Inactive', 'Pending']),
});

export const generateDivisionData = (count = 15) => Array.from({ length: count }, (_, i) => ({
    ...createCommonEntity(i + 1),
    manager: faker.person.fullName(),
    region: faker.helpers.arrayElement(['North', 'South', 'East', 'West']),
  }));

export const generateAreaData = (count = 20) => Array.from({ length: count }, (_, i) => ({
    ...createCommonEntity(i + 1),
    division: faker.commerce.department(),
    totalConsumers: faker.number.int({ min: 100, max: 5000 }),
  }));

// --- ZONE DATA FIX APPLIED HERE ---
export const generateZoneData = (count = 25) => Array.from({ length: count }, (_, i) => ({
    ...createCommonEntity(i + 1),
    // FIX: Changed faker.address.city() to faker.location.city()
    area: faker.location.city(), 
    meterReaders: faker.number.int({ min: 2, max: 10 }),
  }));
// --- ZONE DATA FIX ENDS ---

export const generateConsumerData = (count = 30) => Array.from({ length: count }, (_, i) => ({
    id: `C${1000 + i}`,
    name: faker.person.fullName(),
    meterId: `M${faker.number.int({ min: 50000, max: 90000 })}`,
    // FIX: Changed faker.address.streetAddress() to faker.location.streetAddress()
    address: faker.location.streetAddress(),
    phone: faker.phone.number('###-###-####'),
    joinDate: faker.date.past({ years: 3 }).toLocaleDateString('en-US'),
  }));

export const generateMeterData = (count = 40) => Array.from({ length: count }, (_, i) => ({
    id: `MID${100 + i}`,
    consumerId: `C${faker.number.int({ min: 1000, max: 1029 })}`,
    model: faker.helpers.arrayElement(['Type-A', 'Type-B', 'Smart', 'Legacy']),
    lastReading: faker.number.int({ min: 1000, max: 99999 }),
    installedDate: faker.date.past({ years: 5 }).toLocaleDateString('en-US'),
  }));