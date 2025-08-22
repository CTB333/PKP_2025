import React, {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { IWaitlist, IWaitlistQuestion } from "../../interfaces/waitlist";
import { produce } from "immer";
import { useApi, useTimeoutEffect } from "../../hooks";
import { useSearchParams } from "react-router";

export type FeedbackQuestionSection = {
  title: string;
  questions: IWaitlistQuestion[];
};

type FeedbackContextState = {
  loading: boolean;
  rootStep: number;
  vendorStep: number;
  organizerStep: number;
  firstName: string;
  lastName: string;
  email: string;
  sendEmail: boolean;
  showVendorElement: boolean;
  showOrganizerForm: boolean;
  showVendorForm: boolean;
  vendorSections: FeedbackQuestionSection[];
  organizerSections: FeedbackQuestionSection[];

  errorMessages: {
    firstName?: string;
    lastName?: string;
    email?: string;
  };
};

type FeedbackContextActions = {
  setRootStep: React.Dispatch<React.SetStateAction<number>>;
  setVendorStep: React.Dispatch<React.SetStateAction<number>>;
  setOrganizerStep: React.Dispatch<React.SetStateAction<number>>;
  setFirstName: (v: string) => void;
  setLastName: (v: string) => void;
  setEmail: (v: string) => void;
  toggleSendEmail: () => void;
  setShowVendorElement: (v: boolean) => void;
  setShowOrganizerForm: (v: boolean) => void;
  setShowVendorForm: (v: boolean) => void;

  getAnswer: (
    searchVendorSection: boolean,
    title: string,
    question: string
  ) => string;
  setAnswer: (
    searchVendorSection: boolean,
    title: string,
    question: string,
    value: string
  ) => void;

  setErrorMessages: (errorMessages: {
    firstName?: string;
    lastName?: string;
    email?: string;
  }) => void;
};

type FeedbackContextType = FeedbackContextState & FeedbackContextActions;

const FeedbackContext = createContext<FeedbackContextType>({
  loading: false,
  rootStep: 0,
  organizerStep: 0,
  vendorStep: 0,
  firstName: "",
  lastName: "",
  email: "",
  sendEmail: true,
  showVendorElement: true,
  showOrganizerForm: false,
  showVendorForm: false,
  vendorSections: [],
  organizerSections: [],
  errorMessages: {},

  setRootStep: () => {},
  setOrganizerStep: () => {},
  setVendorStep: () => {},
  setFirstName: () => {},
  setLastName: () => {},
  setEmail: () => {},
  toggleSendEmail: () => {},
  setShowVendorElement: () => {},
  setShowOrganizerForm: (v: boolean) => {},
  setShowVendorForm: (v: boolean) => {},
  getAnswer: (searchVendorSection: boolean, title: string, question: string) =>
    "",
  setAnswer: (
    searchVendorSection: boolean,
    title: string,
    question: string,
    value: string
  ) => {},
  setErrorMessages: () => {},
});

export const useFeedbackContext = () => useContext(FeedbackContext);

export const FeedbackProvider = ({ children }: PropsWithChildren<{}>) => {
  const [searchParams] = useSearchParams();

  const disableSave = useRef(false);

  const { postGetInvolvedV2 } = useApi();

  const [loading, setLoading] = useState(false);

  const [rootStep, setRootStep] = useState(0);
  const [vendorStep, setVendorStep] = useState(0);
  const [organizerStep, setOrganizerStep] = useState(0);

  const [feedbackId, setFeedbackId] = useState(
    searchParams.get("feedbackId") ?? ""
  );

  // Step 1
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // Step 2
  const [email, setEmail] = useState("");
  const [sendEmail, setSendEmail] = useState(true);

  // Step 3
  const [showVendorElement, setShowVendorElement] = useState(true);

  const [showOrganizerForm, setShowOrganizerForm] = useState(false);
  const [showVendorForm, setShowVendorForm] = useState(false);

  // Step 4
  const [vendorSections, setVendorSections] = useState<
    FeedbackQuestionSection[]
  >([
    {
      title: "Finding Events",
      questions: [
        {
          question: "How do you usually find events to participate in?",
          answer: "",
        },
        {
          question: "What's the most frustrating part about this process?",
          answer: "",
        },
      ],
    },
    {
      title: "Booking & Payments",
      questions: [
        {
          question: "How do you currently apply and pay for booth space?",
          answer: "",
        },
        {
          question: "What would make that process smoother?",
          answer: "",
        },
      ],
    },
    {
      title: "Business Goals",
      questions: [
        {
          question: "What's the #1 thing you look for in an event to sell at?",
          answer: "",
        },
        {
          question:
            "Would you use a tool that helps you track sales and ROI per event?",
          answer: "",
        },
      ],
    },
  ]);
  const [organizerSections, setOrganizerSections] = useState<
    FeedbackQuestionSection[]
  >([
    {
      title: "Recruiting Vendors",
      questions: [
        {
          question:
            "How do you currently find and manage vendors for your events?",
          answer: "",
        },
        {
          question:
            "What challenges do you face in vendor communication or applications?",
          answer: "",
        },
      ],
    },
    {
      title: "Event Management",
      questions: [
        {
          question: "Which part of event planning takes you the most time?",
          answer: "",
        },
        {
          question:
            "Would centralized payments and applications save you time?",
          answer: "",
        },
      ],
    },
    {
      title: "Growth Goals",
      questions: [
        {
          question:
            "What's the biggest barrier keeping your events from growing?",
          answer: "",
        },
        {
          question:
            "What features would make you choose Pokopala over other platforms?",
          answer: "",
        },
      ],
    },
  ]);

  const [errorMessages, setErrorMessages] = useState<{
    firstName?: string;
    lastName?: string;
    email?: string;
  }>({});

  const allSections = vendorSections.concat(organizerSections);

  const allAnswers = allSections
    .flatMap((section) => section.questions.map((question) => question.answer))
    .join(" - ");

  useTimeoutEffect(
    () => {
      saveAnswers();
    },
    [firstName, lastName, email, allAnswers],
    850
  );

  useEffect(() => {
    saveAnswers();
  }, [sendEmail, showOrganizerForm, showVendorForm]);

  useTimeoutEffect(
    () => {
      getPrevForm();
    },
    [],
    250
  );

  const toggleSendEmail = () => setSendEmail((prev) => !prev);

  const getAnswer = useCallback(
    (searchVendorSection: boolean, title: string, question: string) =>
      (searchVendorSection ? vendorSections : organizerSections)
        .find((section) => section.title === title)
        ?.questions.find((quest) => quest.question === question)?.answer ?? "",
    [allAnswers]
  );

  const setAnswer = useCallback(
    (
      searchVendorSection: boolean,
      title: string,
      question: string,
      value: string
    ) =>
      (searchVendorSection ? setVendorSections : setOrganizerSections)((prev) =>
        produce(prev, (draft) => {
          const sectionIndex = draft.findIndex(
            (section) => section.title === title
          );

          if (sectionIndex === -1) return;

          const questionIndex = draft[sectionIndex].questions.findIndex(
            (QA) => QA.question === question
          );

          if (questionIndex === -1) return;

          draft[sectionIndex].questions[questionIndex].answer = value;
        })
      ),
    []
  );

  const setStateFromWaitlist = (waitlist: IWaitlist) => {
    const nameSplit = waitlist.name.split(" ");

    const vendorWaitlistQuestionMap: { [key: string]: string } = {};
    const organizerWaitlistQuestionMap: { [key: string]: string } = {};

    for (let QA of waitlist.vendorQuestions) {
      vendorWaitlistQuestionMap[QA.question] = QA.answer;
    }
    for (let QA of waitlist.organizerQuestions) {
      organizerWaitlistQuestionMap[QA.question] = QA.answer;
    }

    disableSave.current = true;

    setFirstName(nameSplit[0] ?? "");
    setLastName(nameSplit[1] ?? "");
    setEmail(waitlist.email);
    setSendEmail(waitlist.sendEmail);
    setShowVendorForm(waitlist.showVendorForm);
    setShowOrganizerForm(waitlist.showOrganizerForm);
    setShowVendorElement(waitlist.showVendorForm);
    setVendorSections((prev) =>
      prev.map((section) => {
        section.questions = section.questions.map((QA) => {
          QA.answer = vendorWaitlistQuestionMap[QA.question];
          return QA;
        });
        return section;
      })
    );
    setOrganizerSections((prev) =>
      prev.map((section) => {
        section.questions = section.questions.map((QA) => {
          QA.answer = organizerWaitlistQuestionMap[QA.question];
          return QA;
        });
        return section;
      })
    );

    disableSave.current = false;
  };

  const getPrevForm = () => {
    if (!feedbackId) {
      window.history.replaceState(null, "", `/feedback`);
      setFeedbackId("");
      return;
    }

    postGetInvolvedV2(
      {
        oldFormId: feedbackId,
      },
      (response) => {
        if (response.err || !response.data) {
          console.log(`Internal error`);
          console.log(``);
          window.history.replaceState(null, "", `/feedback`);
          setFeedbackId("");
          return;
        }

        const waitlist = response.data.waitlist;
        setStateFromWaitlist(waitlist);
      }
    );
  };

  const saveAnswers = () => {
    if (disableSave.current) return;

    if (firstName.length === 0 || lastName.length === 0 || email.length === 0)
      return;

    const vendorQuestions = vendorSections.flatMap(
      (section) => section.questions
    );
    const organizerQuestions = organizerSections.flatMap(
      (section) => section.questions
    );

    const data = {
      waitlist: {
        waitlistId: feedbackId,
        name: `${firstName} ${lastName}`,
        email,
        sendEmail,
        showOrganizerForm,
        showVendorForm,
        vendorQuestions,
        organizerQuestions,
      },
    };

    setLoading(true);
    disableSave.current = true;
    postGetInvolvedV2(data, (response) => {
      disableSave.current = false;
      setLoading(false);

      if (response.err || !response.data) {
        console.log(`Internal error`);
        console.log(``);
        return;
      }

      setFeedbackId(response.data.waitlist.waitlistId);
      window.history.replaceState(
        null,
        "",
        `/feedback?feedbackId=${response.data?.waitlist.waitlistId}`
      );

      const waitlist = response.data.waitlist;
      setStateFromWaitlist(waitlist);
    });
  };

  return (
    <FeedbackContext.Provider
      value={{
        loading,
        rootStep,
        vendorStep,
        organizerStep,
        firstName,
        lastName,
        email,
        sendEmail,
        showVendorElement,
        showOrganizerForm,
        showVendorForm,
        vendorSections,
        organizerSections,
        errorMessages,

        setRootStep,
        setOrganizerStep,
        setVendorStep,
        setFirstName,
        setLastName,
        setEmail,
        toggleSendEmail,
        setShowVendorElement,
        setShowOrganizerForm,
        setShowVendorForm,
        getAnswer,
        setAnswer,
        setErrorMessages,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
};
