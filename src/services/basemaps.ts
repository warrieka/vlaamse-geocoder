export type BasemapType = 'grb' | 'osm' | 'aerial' | 'ngi';

export interface TileConfig {
  url: string;
  attribution: string;
  maxZoom: number;
}

export const getTileConfig = (type: BasemapType): TileConfig => {
  switch (type) {
    case 'grb':
      return {
        url: 'https://geo.api.vlaanderen.be/GRB/wmts/1.0.0/grb_bsk/default/GoogleMapsVL/{z}/{y}/{x}.png',
        attribution: '&copy; <a href="https://www.vlaanderen.be/digitaal-vlaanderen" target="_blank" rel="noopener">Digitaal Vlaanderen</a>',
        maxZoom: 20,
      };
    case 'aerial':
      return {
        url: 'https://geo.api.vlaanderen.be/OMWRGBMRVL/wmts/1.0.0/omwrgbmrvl/default/GoogleMapsVL/{z}/{y}/{x}.png',
        attribution: '&copy; <a href="https://www.vlaanderen.be/digitaal-vlaanderen" target="_blank" rel="noopener">Digitaal Vlaanderen</a>',
        maxZoom: 20,
      };
    case 'ngi':
      // NGI/IGN Belgium CartoWeb.be WMTS (topographic base map of Belgium).
      // OGC template is {TileMatrixSet}/{TileMatrix}/{TileRow}/{TileCol},
      // which maps to Leaflet's {z}/{y}/{x} for the EPSG:3857 matrix set.
      return {
        url: 'https://cartoweb.wmts.ngi.be/1.0.0/topo/default/3857/{z}/{y}/{x}.png',
        attribution: '&copy; <a href="https://www.ngi.be" target="_blank" rel="noopener">NGI / IGN Belgium</a>',
        maxZoom: 17,
      };
    case 'osm':
    default:
      return {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        maxZoom: 19,
      };
  }
};