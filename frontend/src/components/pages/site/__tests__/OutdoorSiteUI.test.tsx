import { render } from 'services/testing/reactTestingLibraryWrapper';
import { useDetailsSections } from 'components/pages/details/useDetailsSections';
import { useOutdoorSite } from 'components/pages/site/useOutdoorSite';
import { OutdoorSiteUI } from 'components/pages/site/OutdoorSiteUI';

jest.mock('components/pages/details/useDetailsSections', () => ({
  useDetailsSections: jest.fn(),
}));
jest.mock('components/pages/site/useOutdoorSite', () => ({
  useOutdoorSite: jest.fn(),
}));
jest.mock('components/pages/details/hooks/useHighlightedSection', () => ({
  useOnScreenSection: jest.fn(),
}));
jest.mock('react-media-hook', () => ({
  useMediaPredicate: () => false,
}));
jest.mock('components/Map', () => ({
  DetailsMapDynamicComponent: () => null,
}));
jest.mock('components/PageHead', () => ({ PageHead: () => null }));
jest.mock('components/Footer', () => ({ Footer: () => null }));
jest.mock('components/OpenMapButton', () => ({ OpenMapButton: () => null }));
jest.mock('components/Modal', () => ({ Modal: () => null }));
jest.mock('components/ImageWithLegend', () => ({ ImageWithLegend: () => null }));
jest.mock('components/Information/MoreLink', () => ({ __esModule: true, default: () => null }));
jest.mock('components/pages/details/Details', () => ({
  DetailsHeaderMobile: () => null,
  marginDetailsChild: '',
}));
jest.mock('components/pages/details/components/DetailsHeader', () => ({
  DetailsHeader: () => null,
}));
jest.mock('components/pages/details/components/DetailsTopIcons', () => ({
  DetailsTopIcons: () => null,
}));
jest.mock('components/pages/details/components/DetailsCoverCarousel', () => ({
  DetailsCoverCarousel: () => null,
}));
jest.mock('components/pages/details/components/DetailsPreview', () => ({
  DetailsPreview: () => null,
}));
jest.mock('components/pages/details/components/DetailsAdvice', () => ({
  DetailsAdvice: () => <div data-testid="details-advice" />,
}));
jest.mock('components/pages/details/components/DetailsInformationDesk', () => ({
  DetailsInformationDesk: () => <div data-testid="details-information-desk" />,
}));
jest.mock('components/pages/details/components/DetailsSection', () => ({
  DetailsSection: ({
    children,
    htmlId,
    titleId,
  }: {
    children?: React.ReactNode;
    htmlId?: string;
    titleId?: string;
  }) => (
    <section data-testid={htmlId ?? titleId}>
      <h2>{titleId}</h2>
      {children}
    </section>
  ),
}));

const mockedUseDetailsSections = useDetailsSections as jest.Mock;
const mockedUseOutdoorSite = useOutdoorSite as jest.Mock;

const outdoorSiteContent = {
  id: '100',
  name: 'Site Escalade Test',
  descriptionTeaser: '',
  images: [],
  practice: null,
  cities: [],
  cities_raw: [],
  pois: [],
  touristicContents: [],
  children: [],
  courses: [],
  access: [],
  viewPoints: [],
  sensitiveAreas: [],
  vigilanceAreas: [],
  service: [],
  infrastructure: null,
  geometry: null,
  bbox: [],
  advice: 'Portez un casque',
  labels: [],
  informationDesks: [],
};

describe('OutdoorSiteUI practical information section', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedUseDetailsSections.mockReturnValue({
      sections: [
        {
          name: 'practicalInformations',
          display: true,
          anchor: true,
          order: 1,
        },
      ],
      anchors: ['practicalInformations'],
    });
    mockedUseOutdoorSite.mockReturnValue({
      id: '100',
      outdoorSiteContent,
      isLoading: false,
      refetch: jest.fn(),
      mobileMapState: 'HIDDEN',
      displayMobileMap: jest.fn(),
      hideMobileMap: jest.fn(),
      sectionsReferences: {},
      sectionsPositions: [],
      sectionRef: {},
      mapId: 'default',
      setMapId: jest.fn(),
    });
  });

  it('does not render the information desks section when there are none', async () => {
    const { findByTestId, queryByTestId } = render(
      <OutdoorSiteUI outdoorSiteUrl="100-site-escalade-test" language="fr" />,
    );

    expect(await findByTestId('details-advice')).toBeInTheDocument();
    expect(queryByTestId('details_informationDesks')).not.toBeInTheDocument();
  });

  it('renders the information desks section when there is at least one', async () => {
    mockedUseOutdoorSite.mockReturnValue({
      ...mockedUseOutdoorSite(),
      outdoorSiteContent: {
        ...outdoorSiteContent,
        informationDesks: [{ id: 1, name: 'Maison du Parc' }],
      },
    });

    const { findByTestId, queryByTestId } = render(
      <OutdoorSiteUI outdoorSiteUrl="100-site-escalade-test" language="fr" />,
    );

    expect(await findByTestId('details_informationDesks')).toBeInTheDocument();
    expect(queryByTestId('details-information-desk')).toBeInTheDocument();
  });

  it('renders the practical information section when only information desks are present', async () => {
    mockedUseOutdoorSite.mockReturnValue({
      ...mockedUseOutdoorSite(),
      outdoorSiteContent: {
        ...outdoorSiteContent,
        advice: '',
        labels: [],
        informationDesks: [{ id: 1, name: 'Maison du Parc' }],
      },
    });

    const { findByTestId, queryByTestId } = render(
      <OutdoorSiteUI outdoorSiteUrl="100-site-escalade-test" language="fr" />,
    );

    expect(await findByTestId('details_informationDesks')).toBeInTheDocument();
    expect(queryByTestId('details-advice')).not.toBeInTheDocument();
    expect(queryByTestId('details-information-desk')).toBeInTheDocument();
  });
});
