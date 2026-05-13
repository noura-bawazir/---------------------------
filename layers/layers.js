var wms_layers = [];


        var lyr_LightGray_0 = new ol.layer.Tile({
            'title': 'Light Gray',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Riyadh_1 = new ol.format.GeoJSON();
var features_Riyadh_1 = format_Riyadh_1.readFeatures(json_Riyadh_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Riyadh_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Riyadh_1.addFeatures(features_Riyadh_1);
var lyr_Riyadh_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Riyadh_1, 
                style: style_Riyadh_1,
                popuplayertitle: 'Riyadh',
                interactive: false,
                title: '<img src="styles/legend/Riyadh_1.png" /> Riyadh'
            });
var format_Riyadh_Resturant1_2 = new ol.format.GeoJSON();
var features_Riyadh_Resturant1_2 = format_Riyadh_Resturant1_2.readFeatures(json_Riyadh_Resturant1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Riyadh_Resturant1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Riyadh_Resturant1_2.addFeatures(features_Riyadh_Resturant1_2);
var lyr_Riyadh_Resturant1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Riyadh_Resturant1_2, 
                style: style_Riyadh_Resturant1_2,
                popuplayertitle: 'Riyadh_Resturant1',
                interactive: true,
                title: '<img src="styles/legend/Riyadh_Resturant1_2.png" /> Riyadh_Resturant1'
            });

lyr_LightGray_0.setVisible(true);lyr_Riyadh_1.setVisible(true);lyr_Riyadh_Resturant1_2.setVisible(true);
var layersList = [lyr_LightGray_0,lyr_Riyadh_1,lyr_Riyadh_Resturant1_2];
lyr_Riyadh_1.set('fieldAliases', {'district_i': 'district_i', 'city_id': 'city_id', 'region_id': 'region_id', 'name_ar': 'name_ar', 'name_en': 'name_en', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'البلد': 'البلد', 'الحي': 'الحي', 'عدد_ا': 'عدد_ا', });
lyr_Riyadh_Resturant1_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'name': 'name', 'categories': 'categories', 'address': 'address', 'lat': 'lat', 'lng': 'lng', 'price': 'price', 'likes': 'likes', 'photos': 'photos', 'tips': 'tips', 'rating': 'rating', 'ratingSign': 'ratingSign', });
lyr_Riyadh_1.set('fieldImages', {'district_i': 'TextEdit', 'city_id': 'TextEdit', 'region_id': 'TextEdit', 'name_ar': 'TextEdit', 'name_en': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'البلد': 'TextEdit', 'الحي': 'TextEdit', 'عدد_ا': 'TextEdit', });
lyr_Riyadh_Resturant1_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'name': 'TextEdit', 'categories': 'TextEdit', 'address': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'price': 'TextEdit', 'likes': 'TextEdit', 'photos': 'TextEdit', 'tips': 'TextEdit', 'rating': 'TextEdit', 'ratingSign': 'TextEdit', });
lyr_Riyadh_1.set('fieldLabels', {'district_i': 'no label', 'city_id': 'no label', 'region_id': 'no label', 'name_ar': 'no label', 'name_en': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'البلد': 'no label', 'الحي': 'no label', 'عدد_ا': 'no label', });
lyr_Riyadh_Resturant1_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'name': 'inline label - always visible', 'categories': 'inline label - always visible', 'address': 'hidden field', 'lat': 'hidden field', 'lng': 'hidden field', 'price': 'inline label - always visible', 'likes': 'inline label - always visible', 'photos': 'hidden field', 'tips': 'no label', 'rating': 'inline label - always visible', 'ratingSign': 'hidden field', });
lyr_Riyadh_Resturant1_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});