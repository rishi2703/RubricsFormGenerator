import { useAppDispatch, useAppSelector } from '@/hooks';
import { setmyRubrics } from '@/store';
import { useMyRubricsDataQuery } from '@/store/api/myRubrics';
import { setGroup, setOption, setQuestion } from '@/store/slices/myRubricsSlice';
import { Group, Option, Question } from '@/types';
import { ChevronDown, ChevronUp,  } from 'lucide-react';
import { PenLine } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import z from 'zod';

const MyRubricsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { myRubricsList, selectedOption } = useAppSelector((state: any) => state.myRubrics);

  const { data: myRubrics, isLoading, error } = useMyRubricsDataQuery();

  const [showGroups, setShowGroups] = useState(false);
  const [expandedGroupId, setExpandedGroupId] = useState<number | null>(null);
  const [expandedQuestionText, setExpandedQuestionText] = useState<string | null>(null);
 const groupSchema = z.object({
    title: z.string().min(3, 'Please enter  valid Group title at least 3 Character'),
  });
  
  type groupInputData = z.infer<typeof groupSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<groupInputData>({
   

  });

  useEffect(() => {
    if (myRubrics) {
      dispatch(setmyRubrics(myRubrics.groups || myRubrics));
    }
  }, [myRubrics, dispatch]);

  const handleShowGroupsClick = () => {
    setShowGroups(!showGroups);

    if (showGroups) {
      setExpandedGroupId(null);
      setExpandedQuestionText(null);
      dispatch(setGroup(null));
      dispatch(setQuestion(null));
      dispatch(setOption(null));
    }
  };
  const handleGroupClick = (group: Group) => {
    setExpandedGroupId(group.id === expandedGroupId ? null : group.id);
    setExpandedQuestionText(null);
    dispatch(setGroup(group));
    dispatch(setQuestion(null));
    dispatch(setOption(null));
  };
  const handleQuestionClick = (question: Question) => {
    setExpandedQuestionText(question.text === expandedQuestionText ? null : question.text);
    dispatch(setQuestion(question));
    dispatch(setOption(null));
  };
  const handleOptionClick = (option: Option) => {
    dispatch(setOption(option));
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

  return (
    <div className="lg:mx-[70px]">
     
      <div className=" border-2  font-bold p-4  bg--[#0d0a0d] rounded-md text-white">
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
        <div style={{ marginTop: 20 }}>
          {myRubricsList.map((group: Group) => (
            <div key={group.id}>
              <div
                onClick={() => handleGroupClick(group)}
                style={{
                  fontWeight: group.id === expandedGroupId ? 'bold' : 'normal',
                }}
                className=" border-2  font-bold p-4 mb-1 flex justify-between items-center  bg-white  text-black rounded-md cursor-pointer"
              >
                <span>{group.title}</span>
               <div className='flex gap-2'> <button
                  className="text-black bg-white px-4 rounded-md"
                  onClick={() => handleEditGroupClick(group)}
                >
                  {' '}
               <PenLine/>
                </button>
                <span> {group.id === expandedGroupId ? <ChevronDown /> : <ChevronUp />}</span></div>
              </div>
              {group.id === expandedGroupId && (
                <div>
                  {group.questions.map((question: Question) => (
                    <div key={question.text}>
                      <div
                        onClick={() => handleQuestionClick(question)}
                        style={{
                          cursor: 'pointer',
                          fontWeight: question.text === expandedQuestionText ? 'bold' : 'normal',
                          padding: '8px ',
                        }}
                        className=" border-2  font-bold p- mb-1 flex justify-between items-center  bg-slate-200  rounded-md"
                      >
                        <span>{question.text}</span>
                        <span>
                          {question.text === expandedQuestionText ? <ChevronDown /> : <ChevronUp />}
                        </span>
                      </div>

                      {question.text === expandedQuestionText && (
                        <div>
                          <div className="grid grid-cols-5  ">
                            {question.options.map((option: Option, idx) => (
                              <div
                                key={option.title}
                                className={`px-4 py-8  text-center cursor-pointer  ${getBackgroundColor(idx + 1)} ${
                                  selectedOption?.title === option.title
                                }`}
                                onClick={() => handleOptionClick(option)}
                              >
                                <div className="text-md font-semibold ">{idx + 1}</div>
                                <div className="text-sm text-gray-400 m-1">{option.title}</div>
                                <div className="text-xs">{option.text}</div>
                                <div>
                                  <input
                                    type="checkbox"
                                    className="transform scale-150"
                                    checked={selectedOption?.title === option.title}
                                    onChange={() => handleOptionClick(option)}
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
    </div>
  );
};

export default MyRubricsPage;
