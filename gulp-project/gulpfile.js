const gulp = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const autoprefixer = require('gulp-autoprefixer').default
const cleanCSS = require('gulp-clean-css')
const rename = require('gulp-rename')
const cssbeautify = require('gulp-cssbeautify')
const browserSync = require('browser-sync').create()

// Компіляція SCSS
function styles() {
  return gulp
    .src('./src/scss/**/*.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(
      autoprefixer({
        cascade: false,
      })
    )
    .pipe(cssbeautify())
    .pipe(gulp.dest('./src/css'))
    .pipe(cleanCSS())
    .pipe(
      rename({
        suffix: '.min',
      })
    )
    .pipe(gulp.dest('./dist/css'))
    .pipe(browserSync.stream())
}

// Сервер
function serve() {
  browserSync.init({
    server: {
      baseDir: './src',
    },
  })

  gulp.watch('./src/scss/**/*.scss', styles)

  gulp.watch('./src/*.html').on('change', browserSync.reload)

  gulp.watch('./src/js/*.js').on('change', browserSync.reload)
}

exports.styles = styles
exports.serve = gulp.series(styles, serve)
exports.default = gulp.series(styles, serve)
