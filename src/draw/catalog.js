'use strict';
const lessons=[];
function register(lesson) {
 if (lessons.some(l=>l.id===lesson.id)) throw Error('Duplicate lesson '+lesson.id);
 lessons.push(lesson);
}
