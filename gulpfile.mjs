import { src, dest, watch, parallel, series } from 'gulp';
import includer from 'gulp-file-include';
import less from 'gulp-less';


export function html() {
  return src('src/*.html')
    .pipe(includer({ prefix: '@@', basepath: '@file' }))
    .pipe(dest('.'));
}

export function styles() {
  return src('src/styles/styles.less')
    .pipe(less())
    .pipe(dest('styles'));
}

export function assets() {
  return src(['src/images/**/*', 'src/fonts/**/*', 'src/js/**/*'], { base: 'src', encoding: false })
    .pipe(dest('.'));
}

export const build = parallel(html, styles, assets);

function watchFiles(done) {
  watch(['src/*.html', 'src/partials/**/*.html', 'src/html/**/*.html'], html);
  watch('src/styles/**/*.less', styles);
  watch(['src/images/**/*', 'src/fonts/**/*', 'src/js/**/*'], assets);
  done();
}

export const dev = series(build, watchFiles);
export default dev;
