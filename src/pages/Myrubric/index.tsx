import { useAppDispatch, useAppSelector } from '@/hooks';
import { setmyRubrics } from '@/store';
import { useMyRubricsDataQuery, useRubricsEvaluationMutation } from '@/store/api/myRubrics';
import { setGroup, setOption, setQuestion } from '@/store/slices/myRubricsSlice';
import { Group, Option, Question, RubricEvaluationPayload } from '@/types';
import { Label } from '@radix-ui/react-dropdown-menu';
import { BookTextIcon, BoxIcon, ChevronDown, ChevronUp, PenBoxIcon, Search } from 'lucide-react';
import { PenLine } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FaComputer } from 'react-icons/fa6';
import z from 'zod';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';

const rubricSchema = z.object({
  internName: z.string().min(3, 'Intern name is required'),
  evaluator: z.string().min(3, 'Evaluator name is required'),
  department: z.string().min(3, 'Department is required'),
  evaluationDate: z.string().min(4, 'Evaluation date is required'),
  strengths: z.string().min(25,'Minimum 256 character required'),
  recommendations: z.string().min(25,'Minimum 256 character required'),
  comments: z.string().min(25,'Minimum 256 character required'),
  overallRecommendation: z.string().min(2, 'Overall recommendation is required'),
  nextReviewDate: z.string().min(4, 'Next review date is required'),
});

type RubricFormInput = z.infer<typeof rubricSchema>;

const MyRubricsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { myRubricsList, selectedOptionsByQuestion } = useAppSelector(
    (state: any) => state.myRubrics
  );

  const { data: myRubrics, isLoading, error, refetch } = useMyRubricsDataQuery();

  const [showGroups, setShowGroups] = useState(false);
  const [expandedGroupId, setExpandedGroupId] = useState<number[]>([]);
  const [expandedQuestionText, setExpandedQuestionText] = useState<number[]>([]);
 const [submitEvaluation, { isLoading: isSubmitting, error: submitError }] = useRubricsEvaluationMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RubricFormInput>({
    resolver: zodResolver(rubricSchema),
  });

  useEffect(() => {
    if (myRubrics) {
      dispatch(setmyRubrics(myRubrics.groups || myRubrics));
    }
    refetch();
  }, [myRubrics, dispatch]);

  const handleShowGroupsClick = () => {
    setShowGroups(!showGroups);

    if (showGroups) {
      setExpandedGroupId([]);
      setExpandedQuestionText([]);
      dispatch(setGroup(null));
      dispatch(setQuestion(null));
    }
  };
  const handleGroupClick = (group: Group) => {
    const isExpanded = expandedGroupId.includes(group.id);

    if (isExpanded) {
      setExpandedGroupId((prev) => prev.filter((id) => id !== group.id));
    } else {
      setExpandedGroupId((prev) => [...prev, group.id]);
    }
    dispatch(setGroup(group));
    dispatch(setQuestion(null));
  };
  const handleQuestionClick = (question: Question) => {
    const isExpanded = expandedQuestionText.includes(question.id);
    if (isExpanded) {
      setExpandedQuestionText((prev) => prev.filter((q) => q !== question.id));
    } else {
      setExpandedQuestionText((prev) => [...prev, question.id]);
    }
    dispatch(setQuestion(question));
  };
  const handleOptionClick = (questionId: any, option: Option) => {
    dispatch(setOption({ questionId, option }));
  };

  const handleEditGroupClick = (group: Group) => {
    navigate('/groups', {
      state: {
        editGroupData: {
          id: group.id,
          title: group.title,
        },
      },
    });
  };

  const getBackgroundColor = (score: number) => {
    switch (score) {
      case 1:
        return 'bg-red-100';
      case 2:
        return 'bg-yellow-100';
      case 3:
        return 'bg-purple-100';
      case 4:
        return 'bg-green-100';
      case 5:
        return 'bg-blue-100';
      default:
        return 'bg-white';
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {JSON.stringify(error)}</div>;
  if (!myRubricsList) return <div>No data available</div>;

const onSubmit = async (data: RubricFormInput) => {
  console.log(data)
  const selectedOptionsArray = Object.entries(selectedOptionsByQuestion).map(
    ([questionId, option]) => ({
      questionId: parseInt(questionId, 10),
      optionId: option.id,
    }),
  );

  const payload: RubricEvaluationPayload = {
    ...data,
    selectedOptions: selectedOptionsArray,
  };
  console.log(' Payload being sent:', payload);

  try {
    const response = await submitEvaluation(payload).unwrap();
    console.log('Success:', response);
  } catch (error) {
    console.error('Failed to submit:', error);
  }
};

  return (
    <div className="lg:mx-[70px]">
      <div className="flex justify-center item center m-2">
        <div className="text-white    ">
          <div className="flex">
            <div className="text-3xl m-2">
              {' '}
              <FaComputer />
            </div>
            <div className="text-3xl m-2"> Intern Evaluation Rubric</div>
          </div>
          <div className="text-md">Comprehensive Performance Assessment (1 – 5 Scale)</div>
        </div>
      </div>

      <div className="mb-4">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="bg-[#202024] text-white p-4  rounded-lg ">
            <div className="flex justify-start py-4 gap-8">
              <div className=" mr-4 mb-2">
                <Label className="mr-2 mb-2"> Intern name:</Label>
                <input type="text" 
                 {...register('internName')}
                className=" text-black rounded-sm text-sm p-1" />
              </div>
              <div className="">
                <Label className="mr-2 mb-2"> Evaluator:</Label>
                <input type="text"
                 {...register('evaluator')}
                className=" text-black  rounded-sm text-sm p-1" />
              </div>
            </div>

            <div className=" flex justify-start py-4 gap-8">
              <div className=" mr-4">
                <Label className="mr-3 mb-2"> Department:</Label>
                <input type="text"
                     {...register('department')}
                className="text-black rounded-sm text-sm p-1" />
              </div>
              <div className="">
                <Label className="mr-4 mb-2"> Evaluation Date:</Label>
                <input type="date"
                   {...register('evaluationDate')}
                className="text-black rounded-sm text-sm p-1 w-48" />
              </div>
            </div>
          </div>
        </form>
      </div>

      <div className=" border-2  font-bold p-4  bg-[#0d0a0d] rounded-md text-white">
        <div
          onClick={handleShowGroupsClick}
          style={{ cursor: 'pointer', userSelect: 'none' }}
          className="flex justify-between items-center"
        >
          <span>My Rubrics</span>
          <span> {showGroups ? <ChevronDown /> : <ChevronUp />}</span>
        </div>
      </div>
      {showGroups && (
        <div style={{ marginTop: 10 }}>
          {myRubricsList.map((group: Group) => (
            <div key={group.id}>
              <div
                onClick={() => handleGroupClick(group)}
                style={{
                  fontWeight: expandedGroupId.includes(group.id) ? 'bold' : 'normal',
                }}
                className=" border-2  font-bold p-4 mb-1 flex justify-between items-center  bg-[#dcfce7]  text-black rounded-md cursor-pointer"
              >
                <span>{group.title}</span>
                <div className="flex gap-2">
                  <button
                    className="text-black px-4 rounded-md"
                    onClick={() => handleEditGroupClick(group)}
                  >
                    <PenLine />
                  </button>
                  <span>
                    {expandedGroupId.includes(group.id) ? <ChevronDown /> : <ChevronUp />}
                  </span>
                </div>
              </div>

              {expandedGroupId.includes(group.id) && (
                <div>
                  {group.questions.map((question: Question) => (
                    <div key={question.id}>
                      <div
                        onClick={() => handleQuestionClick(question)}
                        style={{
                          cursor: 'pointer',
                          fontWeight: expandedQuestionText.includes(question.id)
                            ? 'bold'
                            : 'normal',
                          padding: '18px ',
                        }}
                        className=" border-2  font-bold  mb-1 flex justify-between items-center  bg-slate-200  rounded-md"
                      >
                        <span>{question.text}</span>
                        <span>
                          {expandedQuestionText.includes(question.id) ? (
                            <ChevronUp />
                          ) : (
                            <ChevronDown />
                          )}
                        </span>
                      </div>

                      {expandedQuestionText.includes(question.id) && (
                        <div>
                          <div className="grid grid-cols-5  ">
                            {question.options.map((option: Option, idx) => (
                              <div
                                key={option.id}
                                className={`px-4 py-8  text-center cursor-pointer  ${getBackgroundColor(idx + 1)} ${
                                  selectedOptionsByQuestion[question.id]?.id === option.id
                                }`}
                                onClick={() => handleOptionClick(question.id, option)}
                              >
                                <div className="text-md font-semibold ">{idx + 1}</div>
                                <div className="text-sm text-gray-400 m-1">{option.title}</div>
                                <div className="text-xs">{option.text}</div>
                                <div className="mt-1">
                                  <input
                                    type="checkbox"
                                    className="transform scale-150"
                                    checked={
                                      selectedOptionsByQuestion[question.id]?.id === option.id
                                    }
                                    onChange={() => handleOptionClick(question.id, option)}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="my-4 py-4 bg-slate-50 rounded-lg">
        <p className="mx-4 text-lg flex">
          <span className="mr-2">
            <Search />
          </span>
          Strengths & Areas for Improvement
        </p>
        <div className="border-2 m-4 rounded-lg">
          <Textarea  {...register('strengths')}
            className="text-black"
  placeholder="Enter strengths here..."
          ></Textarea>
        </div>
        <p className="mx-4 text-lg flex">
          <span className="mr-2">
            <PenBoxIcon />
          </span>
          Development Recommendations
        </p>
        <div className="border-2 m-4 rounded-lg">
          <Textarea  {...register('recommendations')}></Textarea>
        </div>
        <p className="mx-4 text-lg flex">
          {' '}
          <span className="mr-2">
            <BookTextIcon />
          </span>
          Overall Comments
        </p>
        <div className="border-2 m-4">
          <Textarea {...register('comments')} ></Textarea>
        </div>
      </div>
      <div className="text-white bg-[#202024] rounded-lg ">
        <div className="m-4 py-4">
          <h3 className="text-2xl text-start font-semibol"> Evaluation Summary</h3>
          <div className="flex  my-4">
            <label className="mr-6 ">Overall Recommendation:</label>
            <select
              id="recommendation"
              className="text-black rounded-sm text-sm p-1 w-56"
                {...register('overallRecommendation')} 
            >
              <option value=""> Select Option</option>
              <option value="exceeded">Exceeded Expectation </option>
              <option value="met">Met Expectation</option>
              <option value="below">Below Expectation </option>
              <option value="recommend_expectation">Recommend Expectation </option>
              <option value="recommend_extension"> Recommend Extension</option>
              <option value="recommend_fulltime"> Recommend For Full-Time</option>
            </select>
          </div>

          <div className="flex my-4 gap-12">
            <label className="mr-8">Next Review Date:</label>
            <input type="date"   {...register('nextReviewDate')} className="w-56 text-black rounded-sm text-sm p-1" />
          </div>
          <div className="my-4 flex justify-end">
  <button
  type='button'
    onClick={handleSubmit(onSubmit)}
    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
  >
    submit
  </button>
</div>

        </div>
      </div>
    </div>
  );
};

export default MyRubricsPage;
