import { render } from 'services/testing/reactTestingLibraryWrapper';
import { useDetailsSections } from 'components/pages/details/useDetailsSections';
import { useTouristicContent } from 'components/pages/touristicContent/useTouristicContent';
import { TouristicContentUIWithoutContext } from 'components/pages/touristicContent/TouristicContentUI';
import { useTouristicEvent } from 'components/pages/touristicEvent/useTouristicEvent';
import { TouristicEventUIWithoutContext } from 'components/pages/touristicEvent/TouristicEventUI';
import { useOutdoorSite } from 'components/pages/site/useOutdoorSite';
import { OutdoorSiteUI } from 'components/pages/site/OutdoorSiteUI';
import { useOutdoorCourse } from 'components/pages/site/useOutdoorCourse';
import { OutdoorCourseUI } from 'components/pages/site/OutdoorCourseUI';

jest.mock('components/pages/details/useDetailsSections', () => ({
  useDetailsSections: jest.fn(),
}));
jest.mock('components/pages/touristicContent/useTouristicContent', () => ({
  useTouristicContent: jest.fn(),
}));
jest.mock('components/pages/touristicEvent/useTouristicEvent', () => ({
  useTouristicEvent: jest.fn(),
}));
jest.mock('components/pages/site/useOutdoorSite', () => ({
  useOutdoorSite: jest.fn(),
}));
jest.mock('components/pages/site/useOutdoorCourse', () => ({
  useOutdoorCourse: jest.fn(),
}));
jest.mock('components/pages/details/hooks/useHighlightedSection', () => ({
  useOnScreenSection: jest.fn(),
}));
jest.mock('react-media-hook', () => ({
  useMediaPredicate: () => false,
}));
jest.mock('components/Map', () => ({
  DetailsMapDynamicComponent: () => null,
  TouristicContentMapDynamicComponent: () => null,
}));
jest.mock('components/PageHead', () => ({ PageHead: () => null }));
jest.mock('components/Footer', () => ({ Footer: () => null }));
jest.mock('components/OpenMapButton', () => ({ OpenMapButton: () => null }));
jest.mock('components/Modal', () => ({ Modal: () => null }));
jest.mock('components/ImageWithLegend', () => ({ ImageWithLegend: () => null }));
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
jest.mock('components/pages/details/components/DetailsSection', () => ({
  DetailsSection: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

const mockedUseDetailsSections = useDetailsSections as jest.Mock;
const mockedUseTouristicContent = useTouristicContent as jest.Mock;
const mockedUseTouristicEvent = useTouristicEvent as jest.Mock;
const mockedUseOutdoorSite = useOutdoorSite as jest.Mock;
const mockedUseOutdoorCourse = useOutdoorCourse as jest.Mock;

const template = '<span data-testid="custom-template">{{ type }}</span>';

const hookContext = {
  isLoading: false,
  refetch: jest.fn(),
  mobileMapState: 'HIDDEN' as const,
  displayMobileMap: jest.fn(),
  hideMobileMap: jest.fn(),
  sectionsReferences: {},
  sectionsPositions: [],
  sectionRef: {},
};

describe('Custom HTML template content type', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedUseDetailsSections.mockReturnValue({
      sections: [
        {
          name: 'customHtml',
          display: true,
          anchor: false,
          order: 1,
          template,
        },
      ],
      anchors: [],
    });
  });

  it('renders "touristicContent" as type in a touristic content page', async () => {
    mockedUseTouristicContent.mockReturnValue({
      ...hookContext,
      id: '257',
      touristicContent: {
        id: '257',
        name: 'Auberge Gaillard',
        descriptionTeaser: '',
        images: [],
        category: { pictogramUri: '', label: '' },
        cities: [],
        cities_raw: [],
        types: [],
        themes: [],
        place: '',
        filesFromAttachments: [],
        practicalInfo: null,
        accessibility: null,
        contact: null,
        email: null,
        website: null,
        sources: [],
        vigilanceAreas: [],
        geometry: null,
        bbox: [],
      },
    });

    const { findByTestId } = render(
      <TouristicContentUIWithoutContext touristicContentUrl="257-auberge-gaillard" language="fr" />,
    );

    expect(await findByTestId('custom-template')).toHaveTextContent(/^touristicContent$/);
  });

  it('renders "touristicEvent" as type in a touristic event page', async () => {
    mockedUseTouristicEvent.mockReturnValue({
      ...hookContext,
      id: '12',
      touristicEventContent: {
        id: '12',
        name: 'Fête de la nature',
        description: '',
        descriptionTeaser: '',
        images: [],
        category: { pictogramUri: '', label: '' },
        cities: [],
        cities_raw: [],
        touristicContents: [],
        sources: [],
        geometry: null,
        bbox: [],
      },
    });

    const { findByTestId } = render(
      <TouristicEventUIWithoutContext touristicEventUrl="12-fete-de-la-nature" language="fr" />,
    );

    expect(await findByTestId('custom-template')).toHaveTextContent(/^touristicEvent$/);
  });

  it('renders "outdoorSite" as type in an outdoor site page', async () => {
    mockedUseOutdoorSite.mockReturnValue({
      ...hookContext,
      id: '100',
      mapId: 'default',
      setMapId: jest.fn(),
      outdoorSiteContent: {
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
      },
    });

    const { findByTestId } = render(
      <OutdoorSiteUI outdoorSiteUrl="100-site-escalade-test" language="fr" />,
    );

    expect(await findByTestId('custom-template')).toHaveTextContent(/^outdoorSite$/);
  });

  it('renders "outdoorCourse" as type in an outdoor course page', async () => {
    mockedUseOutdoorCourse.mockReturnValue({
      ...hookContext,
      id: '22',
      outdoorCourseContent: {
        id: '22',
        name: 'Parcours Test',
        description: '',
        advice: '',
        gear: '',
        equipment: '',
        images: [],
        cities: [],
        cities_raw: [],
        pois: [],
        touristicContents: [],
        sensitiveAreas: [],
        vigilanceAreas: [],
        service: [],
        infrastructure: null,
        geometry: null,
        bbox: [],
      },
    });

    const { findByTestId } = render(
      <OutdoorCourseUI outdoorCourseUrl="22-parcours-test" language="fr" />,
    );

    expect(await findByTestId('custom-template')).toHaveTextContent(/^outdoorCourse$/);
  });
});
