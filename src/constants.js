

export const PHONE_NUMBER = "+7 (4967) 55-55-55"; 
export const PHONE_DISPLAY = "8 (4967) 55-55-55";
export const EMAIL = "zakaz@beton-podolsk.ru";
export const ADDRESS = "Московская обл., г. Подольск, Промышленная ул., д. 1";

export const CONCRETE_GRADES = [
  // GRAVEL (Гравий)
  {
    id: 'm100-g',
    mark: 'М100',
    class: 'B7.5',
    strength: '98 кг/см²',
    mobility: 'П3-П4',
    frostResistance: 'F50',
    waterResistance: 'W2',
    price: 3850,
    description: 'Гравий. Подготовительные работы, подушка под фундамент, дорожное строительство.',
    type: 'gravel'
  },
  {
    id: 'm150-g',
    mark: 'М150',
    class: 'B12.5',
    strength: '164 кг/см²',
    mobility: 'П3-П4',
    frostResistance: 'F75',
    waterResistance: 'W4',
    price: 4050,
    description: 'Гравий. Стяжки полов, фундаменты под небольшие постройки, бетонирование дорожек.',
    type: 'gravel'
  },
  {
    id: 'm200-g',
    mark: 'М200',
    class: 'B15',
    strength: '196 кг/см²',
    mobility: 'П3-П4',
    frostResistance: 'F100',
    waterResistance: 'W4',
    price: 4250,
    description: 'Гравий. Лидер продаж. Ленточные фундаменты, отмостки, лестницы, площадки.',
    type: 'gravel'
  },
  {
    id: 'm250-g',
    mark: 'М250',
    class: 'B20',
    strength: '262 кг/см²',
    mobility: 'П3-П4',
    frostResistance: 'F150',
    waterResistance: 'W6',
    price: 4500,
    description: 'Гравий. Монолитные фундаменты, плиты перекрытий, малонагруженные балки.',
    type: 'gravel'
  },
  {
    id: 'm300-g',
    mark: 'М300',
    class: 'B22.5',
    strength: '295 кг/см²',
    mobility: 'П3-П4',
    frostResistance: 'F200',
    waterResistance: 'W6',
    price: 4700,
    description: 'Гравий. Плитные фундаменты, стены, монолитные строения, заборы.',
    type: 'gravel'
  },
  {
    id: 'm350-g',
    mark: 'М350',
    class: 'B25',
    strength: '327 кг/см²',
    mobility: 'П3-П4',
    frostResistance: 'F200',
    waterResistance: 'W8',
    price: 4950,
    description: 'Гравий. Колонны, балки, чаши бассейнов, ригели, ответственные конструкции.',
    type: 'gravel'
  },
  // GRANITE (Гранит)
  {
    id: 'm300-gr',
    mark: 'М300 (Гранит)',
    class: 'B22.5',
    strength: '295 кг/см²',
    mobility: 'П4',
    frostResistance: 'F300',
    waterResistance: 'W8',
    price: 5350,
    description: 'Гранит. Повышенная прочность. Для ответственных конструкций с высокой нагрузкой.',
    type: 'granite'
  },
  {
    id: 'm350-gr',
    mark: 'М350 (Гранит)',
    class: 'B25',
    strength: '327 кг/см²',
    mobility: 'П4',
    frostResistance: 'F300',
    waterResistance: 'W10',
    price: 5600,
    description: 'Гранит. Высоконагруженные плиты, мостовые конструкции, гидротехнические сооружения.',
    type: 'granite'
  },
   {
    id: 'm400-gr',
    mark: 'М400 (Гранит)',
    class: 'B30',
    strength: '393 кг/см²',
    mobility: 'П4',
    frostResistance: 'F300',
    waterResistance: 'W12',
    price: 5850,
    description: 'Гранит. Строительство мостов, банковских хранилищ, специальных объектов.',
    type: 'granite'
  },
  {
    id: 'm450-gr',
    mark: 'М450 (Гранит)',
    class: 'B35',
    strength: '458 кг/см²',
    mobility: 'П4-П5',
    frostResistance: 'F300',
    waterResistance: 'W14',
    price: 6100,
    description: 'Гранит. Объекты со специальными требованиями по надежности.',
    type: 'granite'
  }
];

export const NAV_LINKS = [
  { name: 'Цены', href: '#prices' },
  { name: 'Калькулятор', href: '#calculator' },
  { name: 'Производство', href: '#production' },
  { name: 'Доставка', href: '#delivery' },
  { name: 'Контакты', href: '#contacts' },
];