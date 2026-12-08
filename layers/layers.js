var wms_layers = [];

var format_QLMTPLR_0 = new ol.format.GeoJSON();
var features_QLMTPLR_0 = format_QLMTPLR_0.readFeatures(json_QLMTPLR_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QLMTPLR_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QLMTPLR_0.addFeatures(features_QLMTPLR_0);
var lyr_QLMTPLR_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QLMTPLR_0, 
                style: style_QLMTPLR_0,
                popuplayertitle: 'İQLİM TİPLƏRİ',
                interactive: true,
    title: 'İQLİM TİPLƏRİ<br />\
    <img src="styles/legend/QLMTPLR_0_0.png" /> Bütün fəsillərdə bol rütubətli soyuq iqlim<br />\
    <img src="styles/legend/QLMTPLR_0_1.png" /> Dağ-tundra iqlimi<br />\
    <img src="styles/legend/QLMTPLR_0_2.png" /> Qışı mülayim keçən yarımsəhra və quru-çöl iqlimi<br />\
    <img src="styles/legend/QLMTPLR_0_3.png" /> Qışı quraq keçən mülayim-isti iqlim<br />\
    <img src="styles/legend/QLMTPLR_0_4.png" /> Qışı quraq keçən soyuq iqlim<br />\
    <img src="styles/legend/QLMTPLR_0_5.png" /> Qışı soyuq keçən yarımsəhra və quru-çöl iqlimi<br />\
    <img src="styles/legend/QLMTPLR_0_6.png" /> Yağıntıları bərabər paylanan mülayim-isti iqlim<br />\
    <img src="styles/legend/QLMTPLR_0_7.png" /> Yayı quraq keçən mülayim-isti iqlim<br />\
    <img src="styles/legend/QLMTPLR_0_8.png" /> Yayı quraq keçən soyuq iqlim<br />\
    <img src="styles/legend/QLMTPLR_0_9.png" /> <br />' });
var group_group1 = new ol.layer.Group({
                                layers: [lyr_QLMTPLR_0,],
                                fold: 'open',
                                title: 'group1'});

lyr_QLMTPLR_0.setVisible(true);
var layersList = [group_group1];
lyr_QLMTPLR_0.set('fieldAliases', {'id': 'id', 'iqlim_tipi': 'iqlim_tipi', });
lyr_QLMTPLR_0.set('fieldImages', {'id': 'TextEdit', 'iqlim_tipi': 'TextEdit', });
lyr_QLMTPLR_0.set('fieldLabels', {'id': 'header label - always visible', 'iqlim_tipi': 'header label - always visible', });
lyr_QLMTPLR_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});