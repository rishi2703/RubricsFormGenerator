import QuesInput from '@/components/InputFeilds/QuesInput';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useDeleteQuesMutation, useQuestionDataQuery } from '@/store/api/questionsApi';
import { setDeleteQues, setQuesList } from '@/store/slices/questionsSlice';
import { editQuestionData, questionId } from '@/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const QuestionPages = () => {
  const [showInput, setShowInput] = useState<boolean>(false);
  const [delteMutation] = useDeleteQuesMutation();
  const [editQuestion, setEditQusetion] = useState<editQuestionData | null>(null);
  const { groupId } = useParams();
  const groupIdObj = groupId ? { id: Number(groupId) } : undefined;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const groupTitle = location.state?.title;
  const quesList = useAppSelector((state) => state.ques.QuesList);
  console.log(quesList);
  const { data, isLoading, isError, error, refetch } = useQuestionDataQuery(
    groupIdObj ?? skipToken
  );

  useEffect(() => {
    if (data) {
      dispatch(setQuesList(data));
    }
    refetch();
  }, [data, dispatch]);

  const handleDelete = async ({ id, quesId }: questionId) => {
    try {
      const result = await delteMutation({ id, quesId }).unwrap();
      if (result) {
        dispatch(setDeleteQues({ id, quesId }));
        console.log({ id, quesId });
      } else {
        console.log('Group could not be deleted');
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <div className="flex justify-end m-4 ">
          <div className="h-12  hover:text-black  border-2  hover:bg-[#f3fc47] w-[150px]  flex items-center justify-center bg-[#2ee827]/10 text-[#2ee827] border-none rounded-r-3xl rounded-l-3xl">
            <button
              className=" flex text-sm   font-bold"
              onClick={() => {
                setEditQusetion(null);
                setShowInput(true);
              }}
            >
              <Plus className="h-4 w-3" />
              Add Question 
            </button>
          </div>
        </div>

          <div className="text-4xl font-bold underline mb-4 text-white ">{groupTitle}</div>
          <div className="mt-4 px-4">
            <table className="table-auto w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="  bg-black/60 text-white text-sm">
                  <th className="text-left p-4">S.NO</th>
                  <th className="text-left p-4"> Question Name</th>
                  <th colSpan={3}></th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td className="text-gray-500">Loading...</td>
                  </tr>
                ) : isError ? (
                  <tr>
                    <td className="text-red-500">Error: {JSON.stringify(error)}</td>
                  </tr>
                ) : quesList && quesList.length > 0 ? (
                  quesList.map((quess, index) => (
                    <tr key={quess.id} className=" bg-[#0d0a0d] shadow-sm rounded font-semibold text-white text-xs">
                      <td className="px-4 py-2">{index + 1}</td>
                      <td className="px-4 py-2">{quess.text}</td>
                  
                   <div className='flex gap-8 justify-center p-1'>
                     <div>
                          <Button
                          variant={'delete'}
                          onClick={() =>
                            quess.id !== undefined &&
                            handleDelete({
                              id: quess.groupId,
                              quesId: Number(quess.id),
                            })
                          }
                        >Delete</Button>
                    </div>
                    
                      <div>
                          <Button
                          variant={'edit'}
                          onClick={() => {
                            setEditQusetion({
                              id: quess.groupId,
                              quesId: Number(quess.id),
                              text: quess.text,
                            });
                            setShowInput(true);
                          }}
                        >
                          Edit
                        </Button>
                      </div>
                     
                    <div>
                          <Button
                          variant={'submit'}
                          onClick={() =>
                            navigate(`/options/${quess.id}`, { state: { text: quess.text } })
                          }
                        >
                          {' '}
                          View
                        </Button>
                    </div>
                   </div>
              
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="text-gray-500">No quess found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
     
      </div>

      <div>
        {showInput && (
          <div>
            <QuesInput
              closeModal={() => setShowInput(false)}
              groupId={Number(groupId!)}
              editData={editQuestion ?? undefined}
              refetch={refetch}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionPages;
