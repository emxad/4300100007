var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_4300100007loc_1 = new ol.format.GeoJSON();
var features_4300100007loc_1 = format_4300100007loc_1.readFeatures(json_4300100007loc_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_4300100007loc_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4300100007loc_1.addFeatures(features_4300100007loc_1);
var lyr_4300100007loc_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_4300100007loc_1, 
                style: style_4300100007loc_1,
                popuplayertitle: '4300100007 loc',
                interactive: true,
                title: '<img src="styles/legend/4300100007loc_1.png" /> 4300100007 loc'
            });
var format_4300100007loc_2 = new ol.format.GeoJSON();
var features_4300100007loc_2 = format_4300100007loc_2.readFeatures(json_4300100007loc_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_4300100007loc_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4300100007loc_2.addFeatures(features_4300100007loc_2);
var lyr_4300100007loc_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_4300100007loc_2, 
                style: style_4300100007loc_2,
                popuplayertitle: '4300100007 loc',
                interactive: true,
                title: '<img src="styles/legend/4300100007loc_2.png" /> 4300100007 loc'
            });
var format_4300100007loc_3 = new ol.format.GeoJSON();
var features_4300100007loc_3 = format_4300100007loc_3.readFeatures(json_4300100007loc_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_4300100007loc_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4300100007loc_3.addFeatures(features_4300100007loc_3);
var lyr_4300100007loc_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_4300100007loc_3, 
                style: style_4300100007loc_3,
                popuplayertitle: '4300100007 loc',
                interactive: true,
                title: '<img src="styles/legend/4300100007loc_3.png" /> 4300100007 loc'
            });
var format_TO4300100007_4 = new ol.format.GeoJSON();
var features_TO4300100007_4 = format_TO4300100007_4.readFeatures(json_TO4300100007_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TO4300100007_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TO4300100007_4.addFeatures(features_TO4300100007_4);
var lyr_TO4300100007_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TO4300100007_4, 
                style: style_TO4300100007_4,
                popuplayertitle: 'TO 4300100007',
                interactive: true,
                title: '<img src="styles/legend/TO4300100007_4.png" /> TO 4300100007'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_4300100007loc_1.setVisible(true);lyr_4300100007loc_2.setVisible(true);lyr_4300100007loc_3.setVisible(true);lyr_TO4300100007_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_4300100007loc_1,lyr_4300100007loc_2,lyr_4300100007loc_3,lyr_TO4300100007_4];
lyr_4300100007loc_1.set('fieldAliases', {'id': 'id', });
lyr_4300100007loc_2.set('fieldAliases', {'id': 'id', });
lyr_4300100007loc_3.set('fieldAliases', {'id': 'id', });
lyr_TO4300100007_4.set('fieldAliases', {'id': 'id', });
lyr_4300100007loc_1.set('fieldImages', {'id': '', });
lyr_4300100007loc_2.set('fieldImages', {'id': '', });
lyr_4300100007loc_3.set('fieldImages', {'id': 'TextEdit', });
lyr_TO4300100007_4.set('fieldImages', {'id': 'TextEdit', });
lyr_4300100007loc_1.set('fieldLabels', {'id': 'no label', });
lyr_4300100007loc_2.set('fieldLabels', {'id': 'no label', });
lyr_4300100007loc_3.set('fieldLabels', {'id': 'no label', });
lyr_TO4300100007_4.set('fieldLabels', {'id': 'no label', });
lyr_TO4300100007_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});