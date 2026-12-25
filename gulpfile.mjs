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

function swiperAssets() {
  return src([
    'node_modules/swiper/swiper-bundle.min.js',
    'node_modules/swiper/swiper-bundle.min.css',
    'node_modules/swiper/swiper-bundle.min.js.map',
    'node_modules/swiper/LICENSE'
  ], { encoding: false }).pipe(dest('vendor/swiper'));
}

function leafletAssets() {
  return src([
    'node_modules/leaflet/dist/leaflet.js',
    'node_modules/leaflet/dist/leaflet.js.map',
    'node_modules/leaflet/dist/leaflet.css',
    'node_modules/leaflet/dist/images/**/*'
  ], { base: 'node_modules/leaflet/dist', encoding: false }).pipe(dest('vendor/leaflet'));
}

function leafletLicense() {
  return src('node_modules/leaflet/LICENSE', { encoding: false }).pipe(dest('vendor/leaflet'));
}

export const build = parallel(html, styles, assets, swiperAssets, leafletAssets, leafletLicense);

function watchFiles(done) {
  watch(['src/*.html', 'src/partials/**/*.html', 'src/html/**/*.html'], html);
  watch('src/styles/**/*.less', styles);
  watch(['src/images/**/*', 'src/fonts/**/*', 'src/js/**/*'], assets);
  done();
}

export const dev = series(build, watchFiles);
export default dev;
