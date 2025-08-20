ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-9880183.135430, -3816505.982099, -2160543.806231, 748433.853541]);
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 0.300000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_BRASILREGIOES_1 = new ol.format.GeoJSON();
var features_BRASILREGIOES_1 = format_BRASILREGIOES_1.readFeatures(json_BRASILREGIOES_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BRASILREGIOES_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BRASILREGIOES_1.addFeatures(features_BRASILREGIOES_1);
var lyr_BRASILREGIOES_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BRASILREGIOES_1, 
                style: style_BRASILREGIOES_1,
                popuplayertitle: 'BRASIL.REGIOES',
                interactive: false,
    title: 'BRASIL.REGIOES<br />\
    <img src="styles/legend/BRASILREGIOES_1_0.png" /> CENTRO-OESTE<br />\
    <img src="styles/legend/BRASILREGIOES_1_1.png" /> NORDESTE<br />\
    <img src="styles/legend/BRASILREGIOES_1_2.png" /> NORTE<br />\
    <img src="styles/legend/BRASILREGIOES_1_3.png" /> SUDESTE<br />\
    <img src="styles/legend/BRASILREGIOES_1_4.png" /> SUL<br />' });
var format_BRASILUF_2 = new ol.format.GeoJSON();
var features_BRASILUF_2 = format_BRASILUF_2.readFeatures(json_BRASILUF_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BRASILUF_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BRASILUF_2.addFeatures(features_BRASILUF_2);
var lyr_BRASILUF_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BRASILUF_2, 
                style: style_BRASILUF_2,
                popuplayertitle: 'BRASIL.UF',
                interactive: false,
    title: 'BRASIL.UF<br />\
    <img src="styles/legend/BRASILUF_2_0.png" /> AC<br />\
    <img src="styles/legend/BRASILUF_2_1.png" /> AL<br />\
    <img src="styles/legend/BRASILUF_2_2.png" /> AP<br />\
    <img src="styles/legend/BRASILUF_2_3.png" /> AM<br />\
    <img src="styles/legend/BRASILUF_2_4.png" /> BA<br />\
    <img src="styles/legend/BRASILUF_2_5.png" /> CE<br />\
    <img src="styles/legend/BRASILUF_2_6.png" /> DF<br />\
    <img src="styles/legend/BRASILUF_2_7.png" /> ES<br />\
    <img src="styles/legend/BRASILUF_2_8.png" /> GO<br />\
    <img src="styles/legend/BRASILUF_2_9.png" /> MA<br />\
    <img src="styles/legend/BRASILUF_2_10.png" /> MT<br />\
    <img src="styles/legend/BRASILUF_2_11.png" /> MS<br />\
    <img src="styles/legend/BRASILUF_2_12.png" /> MG<br />\
    <img src="styles/legend/BRASILUF_2_13.png" /> PA<br />\
    <img src="styles/legend/BRASILUF_2_14.png" /> PB<br />\
    <img src="styles/legend/BRASILUF_2_15.png" /> PR<br />\
    <img src="styles/legend/BRASILUF_2_16.png" /> PE<br />\
    <img src="styles/legend/BRASILUF_2_17.png" /> PI<br />\
    <img src="styles/legend/BRASILUF_2_18.png" /> RJ<br />\
    <img src="styles/legend/BRASILUF_2_19.png" /> RN<br />\
    <img src="styles/legend/BRASILUF_2_20.png" /> RS<br />\
    <img src="styles/legend/BRASILUF_2_21.png" /> RO<br />\
    <img src="styles/legend/BRASILUF_2_22.png" /> RR<br />\
    <img src="styles/legend/BRASILUF_2_23.png" /> SC<br />\
    <img src="styles/legend/BRASILUF_2_24.png" /> SP<br />\
    <img src="styles/legend/BRASILUF_2_25.png" /> SE<br />\
    <img src="styles/legend/BRASILUF_2_26.png" /> TO<br />' });
var format_INS_SAGE_ELETRONORTE_3 = new ol.format.GeoJSON();
var features_INS_SAGE_ELETRONORTE_3 = format_INS_SAGE_ELETRONORTE_3.readFeatures(json_INS_SAGE_ELETRONORTE_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INS_SAGE_ELETRONORTE_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INS_SAGE_ELETRONORTE_3.addFeatures(features_INS_SAGE_ELETRONORTE_3);
var lyr_INS_SAGE_ELETRONORTE_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INS_SAGE_ELETRONORTE_3, 
                style: style_INS_SAGE_ELETRONORTE_3,
                popuplayertitle: 'INS_SAGE_ELETRONORTE',
                interactive: true,
    title: 'INS_SAGE_ELETRONORTE<br />\
    <img src="styles/legend/INS_SAGE_ELETRONORTE_3_0.png" /> 23<br />\
    <img src="styles/legend/INS_SAGE_ELETRONORTE_3_1.png" /> 28<br />\
    <img src="styles/legend/INS_SAGE_ELETRONORTE_3_2.png" /> 31<br />' });
var format_INS_SAGE_CHESF_4 = new ol.format.GeoJSON();
var features_INS_SAGE_CHESF_4 = format_INS_SAGE_CHESF_4.readFeatures(json_INS_SAGE_CHESF_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INS_SAGE_CHESF_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INS_SAGE_CHESF_4.addFeatures(features_INS_SAGE_CHESF_4);
var lyr_INS_SAGE_CHESF_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INS_SAGE_CHESF_4, 
                style: style_INS_SAGE_CHESF_4,
                popuplayertitle: 'INS_SAGE_CHESF',
                interactive: true,
    title: 'INS_SAGE_CHESF<br />\
    <img src="styles/legend/INS_SAGE_CHESF_4_0.png" /> 23<br />\
    <img src="styles/legend/INS_SAGE_CHESF_4_1.png" /> 28<br />\
    <img src="styles/legend/INS_SAGE_CHESF_4_2.png" /> 30<br />\
    <img src="styles/legend/INS_SAGE_CHESF_4_3.png" /> 31<br />' });
var format_INSSAGEFURNAS_5 = new ol.format.GeoJSON();
var features_INSSAGEFURNAS_5 = format_INSSAGEFURNAS_5.readFeatures(json_INSSAGEFURNAS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INSSAGEFURNAS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INSSAGEFURNAS_5.addFeatures(features_INSSAGEFURNAS_5);
var lyr_INSSAGEFURNAS_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INSSAGEFURNAS_5, 
                style: style_INSSAGEFURNAS_5,
                popuplayertitle: 'INS SAGE FURNAS',
                interactive: true,
    title: 'INS SAGE FURNAS<br />\
    <img src="styles/legend/INSSAGEFURNAS_5_0.png" /> 23<br />\
    <img src="styles/legend/INSSAGEFURNAS_5_1.png" /> 28<br />\
    <img src="styles/legend/INSSAGEFURNAS_5_2.png" /> 29<br />\
    <img src="styles/legend/INSSAGEFURNAS_5_3.png" /> 30<br />\
    <img src="styles/legend/INSSAGEFURNAS_5_4.png" /> 31<br />' });
var format_INS_SAGE_SUL_6 = new ol.format.GeoJSON();
var features_INS_SAGE_SUL_6 = format_INS_SAGE_SUL_6.readFeatures(json_INS_SAGE_SUL_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INS_SAGE_SUL_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INS_SAGE_SUL_6.addFeatures(features_INS_SAGE_SUL_6);
var lyr_INS_SAGE_SUL_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INS_SAGE_SUL_6, 
                style: style_INS_SAGE_SUL_6,
                popuplayertitle: 'INS_SAGE_SUL',
                interactive: true,
    title: 'INS_SAGE_SUL<br />\
    <img src="styles/legend/INS_SAGE_SUL_6_0.png" /> 23<br />' });
var group_SINDAT = new ol.layer.Group({
                                layers: [lyr_INS_SAGE_ELETRONORTE_3,lyr_INS_SAGE_CHESF_4,lyr_INSSAGEFURNAS_5,lyr_INS_SAGE_SUL_6,],
                                fold: 'open',
                                title: 'SINDAT'});

lyr_GoogleHybrid_0.setVisible(true);lyr_BRASILREGIOES_1.setVisible(true);lyr_BRASILUF_2.setVisible(true);lyr_INS_SAGE_ELETRONORTE_3.setVisible(true);lyr_INS_SAGE_CHESF_4.setVisible(true);lyr_INSSAGEFURNAS_5.setVisible(true);lyr_INS_SAGE_SUL_6.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_BRASILREGIOES_1,lyr_BRASILUF_2,group_SINDAT];
lyr_BRASILREGIOES_1.set('fieldAliases', {'NM_ESTADO': 'NM_ESTADO', 'NM_REGIAO': 'NM_REGIAO', 'CD_GEOCUF': 'CD_GEOCUF', });
lyr_BRASILUF_2.set('fieldAliases', {'NM_ESTADO': 'NM_ESTADO', 'NM_REGIAO': 'NM_REGIAO', 'CD_GEOCUF': 'CD_GEOCUF', });
lyr_INS_SAGE_ELETRONORTE_3.set('fieldAliases', {'sigla': 'sigla', 'site': 'site', 'versao_sage': 'versao_sage', 'field_4': 'field_4', 'field_5': 'field_5', 'fid': 'fid', 'OBJECTID': 'OBJECTID', 'INS_ID': 'INS_ID', 'NOMELONGO': 'NOMELONGO', 'AGE_ID_PRIN': 'AGE_ID_PRIN', 'AGE_PRIN_NOM': 'AGE_PRIN_NOM', 'SE': 'SE', 'UF': 'UF', 'field_15': 'field_15', 'UF_1': 'UF_1', });
lyr_INS_SAGE_CHESF_4.set('fieldAliases', {'id': 'id', 'sigla': 'sigla', 'site': 'site', 'versao_sage': 'versao_sage', 'SE': 'SE', 'NOME': 'NOME', 'MUN': 'MUN', 'UF': 'UF', 'OBJECTID': 'OBJECTID', 'INS_ID': 'INS_ID', });
lyr_INSSAGEFURNAS_5.set('fieldAliases', {'versao_sage': 'versao_sage', 'nome_inter': 'nome_inter', 'nome_final': 'nome_final', 'OBJECTID': 'OBJECTID', 'SE': 'SE', 'NOME': 'NOME', 'MUN': 'MUN', 'UF': 'UF', 'INS_ID': 'INS_ID', });
lyr_INS_SAGE_SUL_6.set('fieldAliases', {'sigla': 'sigla', 'site': 'site', 'versao_sage': 'versao_sage', 'site_final': 'site_final', 'fid': 'fid', 'OBJECTID': 'OBJECTID', 'INS_ID': 'INS_ID', 'NOMELONGO': 'NOMELONGO', 'AGE_ID_PRIN': 'AGE_ID_PRIN', 'AGE_PRIN_NOM': 'AGE_PRIN_NOM', 'DTPREVISTA': 'DTPREVISTA', 'STR_DTPREVISTA': 'STR_DTPREVISTA', 'DTENTRADA': 'DTENTRADA', 'STR_DTENTRADA': 'STR_DTENTRADA', 'SE': 'SE', 'UF': 'UF', 'NOME': 'NOME', 'MUN': 'MUN', });
lyr_BRASILREGIOES_1.set('fieldImages', {'NM_ESTADO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_GEOCUF': 'TextEdit', });
lyr_BRASILUF_2.set('fieldImages', {'NM_ESTADO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_GEOCUF': 'TextEdit', });
lyr_INS_SAGE_ELETRONORTE_3.set('fieldImages', {'sigla': 'TextEdit', 'site': 'TextEdit', 'versao_sage': 'Range', 'field_4': 'TextEdit', 'field_5': 'TextEdit', 'fid': 'Range', 'OBJECTID': 'TextEdit', 'INS_ID': 'TextEdit', 'NOMELONGO': 'TextEdit', 'AGE_ID_PRIN': 'TextEdit', 'AGE_PRIN_NOM': 'TextEdit', 'SE': 'TextEdit', 'UF': 'TextEdit', 'field_15': 'TextEdit', 'UF_1': 'TextEdit', });
lyr_INS_SAGE_CHESF_4.set('fieldImages', {'id': 'Range', 'sigla': 'TextEdit', 'site': 'TextEdit', 'versao_sage': 'Range', 'SE': 'TextEdit', 'NOME': 'TextEdit', 'MUN': 'TextEdit', 'UF': 'TextEdit', 'OBJECTID': 'Range', 'INS_ID': 'TextEdit', });
lyr_INSSAGEFURNAS_5.set('fieldImages', {'versao_sage': 'Range', 'nome_inter': 'TextEdit', 'nome_final': 'TextEdit', 'OBJECTID': 'Range', 'SE': 'TextEdit', 'NOME': 'TextEdit', 'MUN': 'TextEdit', 'UF': 'TextEdit', 'INS_ID': 'TextEdit', });
lyr_INS_SAGE_SUL_6.set('fieldImages', {'sigla': 'TextEdit', 'site': 'TextEdit', 'versao_sage': 'Range', 'site_final': 'TextEdit', 'fid': 'Range', 'OBJECTID': 'Range', 'INS_ID': 'TextEdit', 'NOMELONGO': 'TextEdit', 'AGE_ID_PRIN': 'TextEdit', 'AGE_PRIN_NOM': 'TextEdit', 'DTPREVISTA': 'CheckBox', 'STR_DTPREVISTA': 'CheckBox', 'DTENTRADA': 'TextEdit', 'STR_DTENTRADA': 'Range', 'SE': 'TextEdit', 'UF': 'TextEdit', 'NOME': 'TextEdit', 'MUN': 'TextEdit', });
lyr_BRASILREGIOES_1.set('fieldLabels', {'NM_ESTADO': 'no label', 'NM_REGIAO': 'no label', 'CD_GEOCUF': 'no label', });
lyr_BRASILUF_2.set('fieldLabels', {'NM_ESTADO': 'no label', 'NM_REGIAO': 'no label', 'CD_GEOCUF': 'no label', });
lyr_INS_SAGE_ELETRONORTE_3.set('fieldLabels', {'sigla': 'inline label - visible with data', 'site': 'inline label - visible with data', 'versao_sage': 'inline label - visible with data', 'field_4': 'hidden field', 'field_5': 'hidden field', 'fid': 'hidden field', 'OBJECTID': 'hidden field', 'INS_ID': 'hidden field', 'NOMELONGO': 'hidden field', 'AGE_ID_PRIN': 'hidden field', 'AGE_PRIN_NOM': 'hidden field', 'SE': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'field_15': 'inline label - visible with data', 'UF_1': 'hidden field', });
lyr_INS_SAGE_CHESF_4.set('fieldLabels', {'id': 'hidden field', 'sigla': 'inline label - visible with data', 'site': 'inline label - visible with data', 'versao_sage': 'inline label - visible with data', 'SE': 'inline label - visible with data', 'NOME': 'inline label - visible with data', 'MUN': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'OBJECTID': 'hidden field', 'INS_ID': 'hidden field', });
lyr_INSSAGEFURNAS_5.set('fieldLabels', {'versao_sage': 'inline label - visible with data', 'nome_inter': 'hidden field', 'nome_final': 'inline label - visible with data', 'OBJECTID': 'hidden field', 'SE': 'inline label - visible with data', 'NOME': 'inline label - visible with data', 'MUN': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'INS_ID': 'hidden field', });
lyr_INS_SAGE_SUL_6.set('fieldLabels', {'sigla': 'inline label - visible with data', 'site': 'inline label - visible with data', 'versao_sage': 'inline label - visible with data', 'site_final': 'hidden field', 'fid': 'hidden field', 'OBJECTID': 'hidden field', 'INS_ID': 'hidden field', 'NOMELONGO': 'hidden field', 'AGE_ID_PRIN': 'hidden field', 'AGE_PRIN_NOM': 'hidden field', 'DTPREVISTA': 'hidden field', 'STR_DTPREVISTA': 'hidden field', 'DTENTRADA': 'hidden field', 'STR_DTENTRADA': 'hidden field', 'SE': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'NOME': 'inline label - visible with data', 'MUN': 'inline label - visible with data', });
lyr_INS_SAGE_SUL_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});