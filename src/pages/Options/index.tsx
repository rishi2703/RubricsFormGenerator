import OptionsInput from '@/components/InputFeilds/OptionsInput';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setDeleteOption, setEditOption, setOptionsList } from '@/store';
import { useDeleteOptionMutation, useOptionsDataQuery } from '@/store/api/optionsApi';

import { optionId, optionswithId } from '@/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';

const OptionsPage = () => {
  const [showInput, setShowInput] = useState<boolean>(false);
  const [deleteMutation] = useDeleteOptionMutation();
  const [editOption, setEditOption] = useState<optionswithId | null>(null);
  const { quesId } = useParams();
  const location = useLocation();
  const QuestionTitle = location.state?.text;
  const quesIdObj = quesId ? { quesId: Number(quesId) } : undefined;
  const dispatch = useAppDispatch();
  const optionsList = useAppSelector((state) => state.option.OptionsList);
  const { data, isLoading, isError, error, refetch } = useOptionsDataQuery(quesIdObj ?? skipToken);
  console.log(optionsList);
  useEffect(() => {
    if (data) {
      dispatch(setOptionsList(data));
    }
  }, [data, dispatch]);

  const handleDelete = async ({ quesId, optId }: { quesId: number; optId: number }) => {
    try {
      const questionId = quesId;
      const result = await deleteMutation({ quesId, optId }).unwrap();
      console.log(quesId, optId);
      if (result) {
        dispatch(setDeleteOption({ quesId, optId }));
        console.log({ quesId, optId });
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
        <div className="flex justify-end m-4 ">
          <div className=" h-12  hover:text-black  border-2  hover:bg-[#f3fc47] w-[150px]  flex items-center justify-center bg-[#2ee827]/10 text-[#2ee827] border-none rounded-r-3xl rounded-l-3xl">
            <button
              className=" flex text-sm  font-bold  "
              onClick={() => {
                setEditOption(null);
                setShowInput(true);
              }}
            >
              <Plus className="h-4 w-3" />
              Add Option Titile{' '}
            </button>
          </div>
        </div>

        <div>
          <div className="text-4xl font-bold underline mb-4 text-white">{QuestionTitle}</div>
          <div className="mt-4 px-4">
            <table className="table-auto w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="bg-black/60 text-white text-sm p-4">
                  <th className="text-left p-4">S.NO</th>
                  <th className="text-left p-4"> Title </th>
                  <th className="text-left p-4"> option </th>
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
                ) : optionsList && optionsList.length > 0 ? (
                  optionsList.map((opts, index) => (
                    <tr
                      key={`${opts.questionId}-${opts.id}`}
                      className="text-white shadow-sm rounded-xl font-semibold bg-[#0d0a0d] text-xs"
                    >
                      <td className="px-2 py-1">{index + 1}</td>

                      <td className="px-2 py-1">{opts.title}</td>
                      <td className="px-2 py-1">{opts.text}</td>

                      <div className="flex gap-8 justify-center p-1">
                        <div>
                          <Button
                            variant={'delete'}
                            onClick={() =>
                              handleDelete({
                                quesId: opts.questionId,
                                optId: opts.id,
                              })
                            }
                          > Delete</Button>
                        </div>
                        <div>
                          <Button
                            variant={'edit'}
                            onClick={() => {
                              setEditOption({
                                questionId: opts.questionId,
                                id: opts.id,
                                text: opts.text,
                                title: opts.title,
                              });
                              setShowInput(true);
                            }}
                          >Edit</Button>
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
            <OptionsInput
              closeModal={() => setShowInput(false)}
              quesId={Number(quesId!)}
              editData={editOption ?? undefined}
              refetch={refetch}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default OptionsPage;
