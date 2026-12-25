import { render } from 'services/testing/reactTestingLibraryWrapper';
import { TouristicContentMap } from 'components/Map/TouristicContentMap/TouristicContentMap';

jest.mock('react-leaflet', () => {
  const ReactActual = jest.requireActual('react');
  const MockMapContainer = ReactActual.forwardRef(function MockMapContainer(
    props: { attributionControl?: boolean; children?: React.ReactNode },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _ref: unknown,
  ) {
    return (
      <div
        data-attribution-control={props.attributionControl === false ? 'false' : 'true'}
        data-testid="MapContainer"
      >
        {props.children}
      </div>
    );
  });

  return {
    MapContainer: MockMapContainer,
    ScaleControl: () => null,
  };
});

jest.mock('components/Map/config', () => ({
  getMapConfig: () => ({
    maximumZoomLevel: 18,
    mapClassicLayers: [],
    mapSatelliteLayers: null,
    zoomAvailableOffline: [0, 18],
  }),
}));
jest.mock('hooks/useTileLayer', () => ({
  useTileLayer: () => ({ map: null, setMapInstance: jest.fn() }),
}));
jest.mock('components/Map/components/BackButton', () => ({ BackButton: () => null }));
jest.mock('components/Map/components/FullScreenControl', () => ({ __esModule: true, default: () => null }));
jest.mock('components/Map/components/ResetView', () => ({ ResetView: () => null }));
jest.mock('components/Map/components/TileLayerManager', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('components/Map/components/ControlSection/ControlSection', () => ({
  ControlSection: () => null,
}));
jest.mock('components/Map/components/LocateControl', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('components/Map/DetailsMap/GeometryList', () => ({ GeometryList: () => null }));
jest.mock('components/Map/DetailsMap/VigilanceAreas', () => ({ VigilanceAreas: () => null }));

describe('TouristicContentMap', () => {
  it('keeps the default map attribution control enabled', () => {
    const { getByTestId } = render(
      <TouristicContentMap
        bbox={{
          corner1: { x: 0, y: 0 },
          corner2: { x: 1, y: 1 },
        }}
        hasZoomControl={false}
        touristicContentGeometry={{
          geometry: null,
          id: '1',
          name: 'Contenu touristique',
          pictogramUri: '',
        }}
      />,
    );

    expect(getByTestId('MapContainer')).toHaveAttribute('data-attribution-control', 'true');
  });
});
