const image = (name) => `${import.meta.env.BASE_URL}img/${name}.jpg`;
export const careImage = image('consultation');
export const treatmentImages = [
 {src:image('nutrition'),alt:'Balanced foods supporting personalised nutrition'},
 {src:image('body-care'),alt:'Illustrative body care products'},
 {src:image('movement'),alt:'Guided movement and flexibility'},
 {src:image('fitness'),alt:'Exercise and body toning'},
 {src:image('body-care'),alt:'Illustrative topical body care products'},
 {src:image('consultation'),alt:'Professional consultation for a personalised care plan'},
];
