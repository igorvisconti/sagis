ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-7347496.075980, -3071112.153325, -3487676.411380, 286033.322396]);
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_linhas_1 = new ol.format.GeoJSON();
var features_linhas_1 = format_linhas_1.readFeatures(json_linhas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_linhas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_linhas_1.addFeatures(features_linhas_1);
var lyr_linhas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_linhas_1, 
                style: style_linhas_1,
                popuplayertitle: 'linhas',
                interactive: true,
    title: 'linhas<br />\
    <img src="styles/legend/linhas_1_0.png" /> 230 kV<br />\
    <img src="styles/legend/linhas_1_1.png" /> 345 kV<br />\
    <img src="styles/legend/linhas_1_2.png" /> 440 kV<br />\
    <img src="styles/legend/linhas_1_3.png" /> 500 kV<br />\
    <img src="styles/legend/linhas_1_4.png" /> 525 kV<br />\
    <img src="styles/legend/linhas_1_5.png" /> 600 kV<br />\
    <img src="styles/legend/linhas_1_6.png" /> 765 kV<br />\
    <img src="styles/legend/linhas_1_7.png" /> 800 kV<br />' });
var format_rede25subs_2 = new ol.format.GeoJSON();
var features_rede25subs_2 = format_rede25subs_2.readFeatures(json_rede25subs_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rede25subs_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rede25subs_2.addFeatures(features_rede25subs_2);
cluster_rede25subs_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_rede25subs_2
});
var lyr_rede25subs_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_rede25subs_2, 
                style: style_rede25subs_2,
                popuplayertitle: 'rede25 — subs',
                interactive: true,
                title: '<img src="styles/legend/rede25subs_2.png" /> rede25 — subs'
            });
var format_sindatsubs_3 = new ol.format.GeoJSON();
var features_sindatsubs_3 = format_sindatsubs_3.readFeatures(json_sindatsubs_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sindatsubs_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sindatsubs_3.addFeatures(features_sindatsubs_3);
var lyr_sindatsubs_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sindatsubs_3, 
                style: style_sindatsubs_3,
                popuplayertitle: 'sindat — subs',
                interactive: true,
                title: '<img src="styles/legend/sindatsubs_3.png" /> sindat — subs'
            });
var format_sindatusi_4 = new ol.format.GeoJSON();
var features_sindatusi_4 = format_sindatusi_4.readFeatures(json_sindatusi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sindatusi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sindatusi_4.addFeatures(features_sindatusi_4);
cluster_sindatusi_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_sindatusi_4
});
var lyr_sindatusi_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_sindatusi_4, 
                style: style_sindatusi_4,
                popuplayertitle: 'sindat — usi',
                interactive: true,
    title: 'sindat — usi<br />\
    <img src="styles/legend/sindatusi_4_0.png" /> UEE<br />\
    <img src="styles/legend/sindatusi_4_1.png" /> UFV<br />\
    <img src="styles/legend/sindatusi_4_2.png" /> UHB<br />\
    <img src="styles/legend/sindatusi_4_3.png" /> UHE<br />\
    <img src="styles/legend/sindatusi_4_4.png" /> UTE<br />\
    <img src="styles/legend/sindatusi_4_5.png" /> UTN<br />' });
var format_Chesf_5 = new ol.format.GeoJSON();
var features_Chesf_5 = format_Chesf_5.readFeatures(json_Chesf_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Chesf_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Chesf_5.addFeatures(features_Chesf_5);
var lyr_Chesf_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Chesf_5, 
                style: style_Chesf_5,
                popuplayertitle: 'Chesf',
                interactive: true,
    title: 'Chesf<br />\
    <img src="styles/legend/Chesf_5_0.png" /> 23<br />\
    <img src="styles/legend/Chesf_5_1.png" /> 28<br />\
    <img src="styles/legend/Chesf_5_2.png" /> 29<br />\
    <img src="styles/legend/Chesf_5_3.png" /> 30<br />\
    <img src="styles/legend/Chesf_5_4.png" /> 31<br />' });
var format_Eletronorte_6 = new ol.format.GeoJSON();
var features_Eletronorte_6 = format_Eletronorte_6.readFeatures(json_Eletronorte_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eletronorte_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eletronorte_6.addFeatures(features_Eletronorte_6);
var lyr_Eletronorte_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eletronorte_6, 
                style: style_Eletronorte_6,
                popuplayertitle: 'Eletronorte',
                interactive: true,
    title: 'Eletronorte<br />\
    <img src="styles/legend/Eletronorte_6_0.png" /> 23<br />\
    <img src="styles/legend/Eletronorte_6_1.png" /> 28<br />\
    <img src="styles/legend/Eletronorte_6_2.png" /> 29<br />\
    <img src="styles/legend/Eletronorte_6_3.png" /> 31<br />' });
var format_Eletrosul_7 = new ol.format.GeoJSON();
var features_Eletrosul_7 = format_Eletrosul_7.readFeatures(json_Eletrosul_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Eletrosul_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Eletrosul_7.addFeatures(features_Eletrosul_7);
var lyr_Eletrosul_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Eletrosul_7, 
                style: style_Eletrosul_7,
                popuplayertitle: 'Eletrosul',
                interactive: true,
    title: 'Eletrosul<br />\
    <img src="styles/legend/Eletrosul_7_0.png" /> 23<br />\
    <img src="styles/legend/Eletrosul_7_1.png" /> 28<br />\
    <img src="styles/legend/Eletrosul_7_2.png" /> 29<br />' });
var format_Furnas_8 = new ol.format.GeoJSON();
var features_Furnas_8 = format_Furnas_8.readFeatures(json_Furnas_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Furnas_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Furnas_8.addFeatures(features_Furnas_8);
var lyr_Furnas_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Furnas_8, 
                style: style_Furnas_8,
                popuplayertitle: 'Furnas',
                interactive: true,
    title: 'Furnas<br />\
    <img src="styles/legend/Furnas_8_0.png" /> 23<br />\
    <img src="styles/legend/Furnas_8_1.png" /> 28<br />\
    <img src="styles/legend/Furnas_8_2.png" /> 29<br />\
    <img src="styles/legend/Furnas_8_3.png" /> 30<br />\
    <img src="styles/legend/Furnas_8_4.png" /> 31<br />' });
var group_SINDAT = new ol.layer.Group({
                                layers: [lyr_sindatsubs_3,lyr_sindatusi_4,],
                                fold: 'close',
                                title: 'SINDAT'});
var group_EPE = new ol.layer.Group({
                                layers: [lyr_linhas_1,lyr_rede25subs_2,],
                                fold: 'open',
                                title: 'EPE'});

lyr_GoogleHybrid_0.setVisible(true);lyr_linhas_1.setVisible(false);lyr_rede25subs_2.setVisible(false);lyr_sindatsubs_3.setVisible(false);lyr_sindatusi_4.setVisible(false);lyr_Chesf_5.setVisible(true);lyr_Eletronorte_6.setVisible(true);lyr_Eletrosul_7.setVisible(true);lyr_Furnas_8.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,group_EPE,group_SINDAT,lyr_Chesf_5,lyr_Eletronorte_6,lyr_Eletrosul_7,lyr_Furnas_8];
lyr_linhas_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nome': 'Nome', 'Agente': 'Agente', 'Tensao': 'Tensao', 'Km': 'Km', 'Ano': 'Ano', 'source': 'source', });
lyr_rede25subs_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Nome': 'Nome', 'Agente': 'Agente', 'Ano': 'Ano', 'Tensao': 'Tensao', 'NM_MUNICIP': 'NM_MUNICIP', 'NM_ESTADO': 'NM_ESTADO', 'NM_REGIAO': 'NM_REGIAO', });
lyr_sindatsubs_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'INS_ID': 'INS_ID', 'NOMELONGO': 'NOMELONGO', 'AGE_ID_PRIN': 'AGE_ID_PRIN', 'AGE_PRIN_NOM': 'AGE_PRIN_NOM', 'DTPREVISTA': 'DTPREVISTA', 'STR_DTPREVISTA': 'STR_DTPREVISTA', 'DTENTRADA': 'DTENTRADA', 'STR_DTENTRADA': 'STR_DTENTRADA', 'NM_ESTADO': 'NM_ESTADO', 'NM_REGIAO': 'NM_REGIAO', 'CD_GEOCUF': 'CD_GEOCUF', 'UF': 'UF', 'SE': 'SE', 'NM_MUNICIP': 'NM_MUNICIP', 'CD_GEOCMU': 'CD_GEOCMU', 'TPINS': 'TPINS', 'NOME': 'NOME', });
lyr_sindatusi_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'INS_ID': 'INS_ID', 'NOM_MODALIDADEOPERUSICONJ': 'NOM_MODALIDADEOPERUSICONJ', 'NOMELONGO': 'NOMELONGO', 'DTPREVISTA': 'DTPREVISTA', 'STR_DTPREVISTA': 'STR_DTPREVISTA', 'DTENTRADA': 'DTENTRADA', 'STR_DTENTRADA': 'STR_DTENTRADA', 'TPUSINA_ID': 'TPUSINA_ID', 'NOME_TPUSINA': 'NOME_TPUSINA', 'NM_MUNICIP': 'NM_MUNICIP', 'SIGLA': 'SIGLA', 'UF': 'UF', 'SE': 'SE', 'NOME': 'NOME', 'NOME2': 'NOME2', });
lyr_Chesf_5.set('fieldAliases', {'versao_sage': 'versao_sage', 'fid': 'fid', 'TIPO': 'TIPO', 'NOME': 'NOME', 'MUN': 'MUN', 'UF': 'UF', 'AGE_ID_PRIN': 'AGE_ID_PRIN', 'AGE_PRIN_NOM': 'AGE_PRIN_NOM', 'SIGLA_SINDAT': 'SIGLA_SINDAT', 'site': 'site', 'id_site': 'id_site', 'EBR': 'EBR', });
lyr_Eletronorte_6.set('fieldAliases', {'versao_sage': 'versao_sage', 'fid': 'fid', 'TIPO': 'TIPO', 'NOME': 'NOME', 'MUN': 'MUN', 'UF': 'UF', 'AGE_ID_PRIN': 'AGE_ID_PRIN', 'AGE_PRIN_NOM': 'AGE_PRIN_NOM', 'SIGLA_SINDAT': 'SIGLA_SINDAT', 'site': 'site', 'id_site': 'id_site', 'EBR': 'EBR', });
lyr_Eletrosul_7.set('fieldAliases', {'versao_sage': 'versao_sage', 'fid': 'fid', 'TIPO': 'TIPO', 'NOME': 'NOME', 'MUN': 'MUN', 'UF': 'UF', 'AGE_ID_PRIN': 'AGE_ID_PRIN', 'AGE_PRIN_NOM': 'AGE_PRIN_NOM', 'SIGLA_SINDAT': 'SIGLA_SINDAT', 'site': 'site', 'id_site': 'id_site', 'EBR': 'EBR', });
lyr_Furnas_8.set('fieldAliases', {'versao_sage': 'versao_sage', 'fid': 'fid', 'TIPO': 'TIPO', 'NOME': 'NOME', 'MUN': 'MUN', 'UF': 'UF', 'AGE_ID_PRIN': 'AGE_ID_PRIN', 'AGE_PRIN_NOM': 'AGE_PRIN_NOM', 'SIGLA_SINDAT': 'SIGLA_SINDAT', 'site': 'site', 'id_site': 'id_site', 'EBR': 'EBR', });
lyr_linhas_1.set('fieldImages', {'OBJECTID': 'Range', 'Nome': 'TextEdit', 'Agente': 'TextEdit', 'Tensao': 'TextEdit', 'Km': 'TextEdit', 'Ano': 'Range', 'source': 'TextEdit', });
lyr_rede25subs_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'Nome': 'TextEdit', 'Agente': 'TextEdit', 'Ano': 'TextEdit', 'Tensao': 'TextEdit', 'NM_MUNICIP': '', 'NM_ESTADO': '', 'NM_REGIAO': '', });
lyr_sindatsubs_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'INS_ID': 'TextEdit', 'NOMELONGO': 'TextEdit', 'AGE_ID_PRIN': 'TextEdit', 'AGE_PRIN_NOM': 'TextEdit', 'DTPREVISTA': 'TextEdit', 'STR_DTPREVISTA': 'TextEdit', 'DTENTRADA': 'TextEdit', 'STR_DTENTRADA': 'TextEdit', 'NM_ESTADO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'CD_GEOCUF': 'TextEdit', 'UF': 'TextEdit', 'SE': 'TextEdit', 'NM_MUNICIP': 'TextEdit', 'CD_GEOCMU': 'TextEdit', 'TPINS': 'TextEdit', 'NOME': 'TextEdit', });
lyr_sindatusi_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'INS_ID': 'TextEdit', 'NOM_MODALIDADEOPERUSICONJ': 'TextEdit', 'NOMELONGO': 'TextEdit', 'DTPREVISTA': 'TextEdit', 'STR_DTPREVISTA': 'TextEdit', 'DTENTRADA': 'TextEdit', 'STR_DTENTRADA': 'TextEdit', 'TPUSINA_ID': 'TextEdit', 'NOME_TPUSINA': 'TextEdit', 'NM_MUNICIP': 'TextEdit', 'SIGLA': 'TextEdit', 'UF': 'TextEdit', 'SE': 'TextEdit', 'NOME': 'TextEdit', 'NOME2': 'TextEdit', });
lyr_Chesf_5.set('fieldImages', {'versao_sage': 'Range', 'fid': 'Range', 'TIPO': 'TextEdit', 'NOME': 'TextEdit', 'MUN': 'TextEdit', 'UF': 'TextEdit', 'AGE_ID_PRIN': 'TextEdit', 'AGE_PRIN_NOM': 'TextEdit', 'SIGLA_SINDAT': 'TextEdit', 'site': 'TextEdit', 'id_site': 'Range', 'EBR': '', });
lyr_Eletronorte_6.set('fieldImages', {'versao_sage': 'Range', 'fid': 'Range', 'TIPO': 'TextEdit', 'NOME': 'TextEdit', 'MUN': 'TextEdit', 'UF': 'TextEdit', 'AGE_ID_PRIN': 'TextEdit', 'AGE_PRIN_NOM': 'TextEdit', 'SIGLA_SINDAT': 'TextEdit', 'site': 'TextEdit', 'id_site': 'Range', 'EBR': 'TextEdit', });
lyr_Eletrosul_7.set('fieldImages', {'versao_sage': 'Range', 'fid': 'Range', 'TIPO': 'TextEdit', 'NOME': 'TextEdit', 'MUN': 'TextEdit', 'UF': 'TextEdit', 'AGE_ID_PRIN': 'TextEdit', 'AGE_PRIN_NOM': 'TextEdit', 'SIGLA_SINDAT': 'TextEdit', 'site': 'TextEdit', 'id_site': 'Range', 'EBR': 'TextEdit', });
lyr_Furnas_8.set('fieldImages', {'versao_sage': 'Range', 'fid': 'Range', 'TIPO': 'TextEdit', 'NOME': 'TextEdit', 'MUN': 'TextEdit', 'UF': 'TextEdit', 'AGE_ID_PRIN': 'TextEdit', 'AGE_PRIN_NOM': 'TextEdit', 'SIGLA_SINDAT': 'TextEdit', 'site': 'TextEdit', 'id_site': 'Range', 'EBR': 'TextEdit', });
lyr_linhas_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Nome': 'no label', 'Agente': 'hidden field', 'Tensao': 'inline label - visible with data', 'Km': 'inline label - visible with data', 'Ano': 'inline label - visible with data', 'source': 'hidden field', });
lyr_rede25subs_2.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'no label', 'Nome': 'no label', 'Agente': 'inline label - visible with data', 'Ano': 'no label', 'Tensao': 'inline label - visible with data', 'NM_MUNICIP': 'hidden field', 'NM_ESTADO': 'hidden field', 'NM_REGIAO': 'hidden field', });
lyr_sindatsubs_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'INS_ID': 'hidden field', 'NOMELONGO': 'hidden field', 'AGE_ID_PRIN': 'hidden field', 'AGE_PRIN_NOM': 'no label', 'DTPREVISTA': 'hidden field', 'STR_DTPREVISTA': 'hidden field', 'DTENTRADA': 'hidden field', 'STR_DTENTRADA': 'hidden field', 'NM_ESTADO': 'hidden field', 'NM_REGIAO': 'hidden field', 'CD_GEOCUF': 'hidden field', 'UF': 'inline label - visible with data', 'SE': 'hidden field', 'NM_MUNICIP': 'hidden field', 'CD_GEOCMU': 'hidden field', 'TPINS': 'no label', 'NOME': 'no label', });
lyr_sindatusi_4.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'INS_ID': 'inline label - visible with data', 'NOM_MODALIDADEOPERUSICONJ': 'no label', 'NOMELONGO': 'hidden field', 'DTPREVISTA': 'hidden field', 'STR_DTPREVISTA': 'hidden field', 'DTENTRADA': 'hidden field', 'STR_DTENTRADA': 'hidden field', 'TPUSINA_ID': 'inline label - visible with data', 'NOME_TPUSINA': 'no label', 'NM_MUNICIP': 'inline label - visible with data', 'SIGLA': 'hidden field', 'UF': 'no label', 'SE': 'no label', 'NOME': 'hidden field', 'NOME2': 'no label', });
lyr_Chesf_5.set('fieldLabels', {'versao_sage': 'inline label - visible with data', 'fid': 'hidden field', 'TIPO': 'no label', 'NOME': 'no label', 'MUN': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'AGE_ID_PRIN': 'hidden field', 'AGE_PRIN_NOM': 'no label', 'SIGLA_SINDAT': 'hidden field', 'site': 'inline label - visible with data', 'id_site': 'hidden field', 'EBR': 'no label', });
lyr_Eletronorte_6.set('fieldLabels', {'versao_sage': 'inline label - always visible', 'fid': 'hidden field', 'TIPO': 'no label', 'NOME': 'no label', 'MUN': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'AGE_ID_PRIN': 'hidden field', 'AGE_PRIN_NOM': 'no label', 'SIGLA_SINDAT': 'hidden field', 'site': 'inline label - visible with data', 'id_site': 'hidden field', 'EBR': 'no label', });
lyr_Eletrosul_7.set('fieldLabels', {'versao_sage': 'inline label - visible with data', 'fid': 'hidden field', 'TIPO': 'no label', 'NOME': 'no label', 'MUN': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'AGE_ID_PRIN': 'hidden field', 'AGE_PRIN_NOM': 'no label', 'SIGLA_SINDAT': 'hidden field', 'site': 'inline label - visible with data', 'id_site': 'hidden field', 'EBR': 'no label', });
lyr_Furnas_8.set('fieldLabels', {'versao_sage': 'inline label - visible with data', 'fid': 'hidden field', 'TIPO': 'no label', 'NOME': 'no label', 'MUN': 'inline label - visible with data', 'UF': 'inline label - visible with data', 'AGE_ID_PRIN': 'hidden field', 'AGE_PRIN_NOM': 'no label', 'SIGLA_SINDAT': 'hidden field', 'site': 'inline label - visible with data', 'id_site': 'hidden field', 'EBR': 'no label', });
lyr_Furnas_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});