import _ from 'lodash';
import seed from './seed';

const allCategories = _.uniq(seed.items.map((i) => i.category));
console.log(allCategories);
const allBadges = _.uniq(seed.items.map((i) => i.badge));
console.log(allBadges);
const allBrands = _.uniq(seed.items.map((i) => i.brand));
console.log(allBrands);