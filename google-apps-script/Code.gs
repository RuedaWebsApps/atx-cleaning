/**
 * GOOGLE APPS SCRIPT — CALIFICACIONES ATX STAR CLEANING (ARKNICA)
 * Carpeta Drive: Mi unidad / Clientes - Formularios y Sheets / ATX Star Cleaning
 * Hoja: "Calificaciones - ATX Star Cleaning"
 * URL: https://docs.google.com/spreadsheets/d/1IjzaMEIoAtT6gC-i0traOr5vpFfIa25FYEKWy66e2A4/edit#gid=0
 *
 * INSTRUCCIONES (1 MINUTO):
 * 1. Abre la hoja en tu cuenta de Arknica (arknica.tec@gmail.com):
 *    https://docs.google.com/spreadsheets/d/1IjzaMEIoAtT6gC-i0traOr5vpFfIa25FYEKWy66e2A4/edit
 * 2. Ve a: Extensiones -> Apps Script
 * 3. Borra el código por defecto y pega TODO este archivo.
 * 4. Haz clic en "Implementar" -> "Nueva implementación" -> Tipo: "Aplicación web":
 *    - Ejecutar como: "Yo (arknica.tec@gmail.com)"
 *    - Quién tiene acceso: "Cualquier persona" (Anyone)
 * 5. Copia la URL /exec y pégala en `src/config/reviewsConfig.ts` en `CUSTOM_APPS_SCRIPT_URL`.
 */

var SPREADSHEET_ID = '1IjzaMEIoAtT6gC-i0traOr5vpFfIa25FYEKWy66e2A4';

var HEADERS = [
  'Fecha',
  'Nombre Cliente',
  'Estrellas',
  'Estrellas Visual',
  'Servicio',
  'Comentario',
  'Ubicación',
  'Idioma',
  'Visible'
];

function getTargetSheet_() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName('Calificaciones') || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setBackground('#54105F')
      .setFontColor('#FFFFFF')
      .setFontWeight('bold')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function starsVisual_(rating) {
  var r = Math.max(1, Math.min(5, Number(rating) || 5));
  return '★★★★★'.slice(0, r) + '☆☆☆☆☆'.slice(0, 5 - r);
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  try {
    var sheet = getTargetSheet_();
    var lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return jsonResponse_({
        status: 'success',
        reviews: [],
        totalCount: 0,
        averageRating: 5
      });
    }

    var values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    var reviews = [];
    var sum = 0;

    for (var i = 0; i < values.length; i++) {
      var row = values[i];
      var visibleFlag = String(row[8] || 'SI').trim().toUpperCase();
      if (visibleFlag === 'NO' || visibleFlag === 'FALSE' || visibleFlag === '0') {
        continue;
      }

      var name = String(row[1] || '').trim();
      var rating = Math.max(1, Math.min(5, Math.round(Number(row[2]) || 5)));
      var comment = String(row[5] || '').trim();
      if (!name && !comment) {
        continue;
      }

      var rawDate = row[0];
      var isoDate = rawDate instanceof Date ? rawDate.toISOString() : String(rawDate || '');

      sum += rating;
      reviews.push({
        id: 'row-' + (i + 2),
        createdAt: isoDate,
        name: name || 'ATX Client',
        rating: rating,
        service: String(row[4] || '').trim(),
        comment: comment,
        location: String(row[6] || 'Austin, TX').trim(),
        lang: String(row[7] || 'en').trim()
      });
    }

    reviews.reverse();

    var totalCount = reviews.length;
    var averageRating = totalCount > 0 ? Math.round((sum / totalCount) * 10) / 10 : 5;

    return jsonResponse_({
      status: 'success',
      reviews: reviews.slice(0, 50),
      totalCount: totalCount,
      averageRating: averageRating
    });
  } catch (error) {
    return jsonResponse_({
      status: 'error',
      message: error.toString()
    });
  }
}

function doPost(e) {
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    if (data.website_hp && String(data.website_hp).trim() !== '') {
      return jsonResponse_({ status: 'success', message: 'Filtered' });
    }

    var name = String(data.name || '').trim().slice(0, 80);
    var rating = Math.max(1, Math.min(5, Math.round(Number(data.rating) || 5)));
    var service = String(data.service || 'Residential Cleaning').trim().slice(0, 80);
    var comment = String(data.comment || '').trim().slice(0, 1000);
    var location = String(data.location || 'Austin, TX').trim().slice(0, 80);
    var lang = String(data.lang || 'en').trim().slice(0, 5);

    if (!name) {
      return jsonResponse_({ status: 'error', message: 'Name is required' });
    }

    var sheet = getTargetSheet_();
    var now = new Date();

    sheet.appendRow([
      now,
      name,
      rating,
      starsVisual_(rating),
      service,
      comment,
      location,
      lang,
      'SI'
    ]);

    var newRowIndex = sheet.getLastRow();
    sheet.getRange(newRowIndex, 3, 1, 2).setHorizontalAlignment('center');
    sheet.getRange(newRowIndex, 4).setFontColor('#D6A34A').setFontWeight('bold');
    sheet.getRange(newRowIndex, 9).setHorizontalAlignment('center');

    return jsonResponse_({
      status: 'success',
      review: {
        id: 'row-' + newRowIndex,
        createdAt: now.toISOString(),
        name: name,
        rating: rating,
        service: service,
        comment: comment,
        location: location,
        lang: lang
      }
    });
  } catch (error) {
    return jsonResponse_({
      status: 'error',
      message: error.toString()
    });
  }
}
