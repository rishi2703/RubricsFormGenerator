import OptionsInput from '@/components/InputFeilds/OptionsInput';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setDeleteOption, setEditOption, setOptionsList } from '@/store';
import { useDeleteOptionMutation, useOptionsDataQuery } from '@/store/api/optionsApi';

import { Button } from '@/stories/Button';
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
      <div className="bg-white w-full   ">
        <div className="flex justify-end m-4 ">
          <div className=" h-12 text-black  border-2 rounded-lg bg-blue-500 w-[150px]  flex items-center ">
            <button
              className=" flex text-sm  text-white"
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
           <div className='text-4xl font-bold underline mb-4'>{QuestionTitle}</div>
          <div className="mt-4 px-4">
            <table className="table-auto w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left px-4 py-2">S.NO</th>
                  <th className="text-left px-4 py-2"> Title </th>
                  <th className="text-left px-4 py-2"> option </th>
                  <th></th>
                  <th></th>
                  <th></th>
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
                      className="bg-white shadow-sm rounded"
                    >
                      <td className="px-4 py-2">{index + 1}</td>

                      <td className="px-4 py-2">{opts.title}</td>
                      <td className="px-4 py-2">{opts.text}</td>
                      <td>
                        <Button
                          label={'Delete'}
                          backgroundColor={'red'}
                          onClick={() =>                         
                            handleDelete({
                              quesId: opts.questionId,
                              optId: opts.id,
                            })
                          }
                        ></Button>
                      </td>
                      <td>
                        <Button
                          label={'Edit'}
                          backgroundColor={'yellow'}
                          onClick={() => {
                            setEditOption({
                              questionId: opts.questionId,
                              id: opts.id,
                              text: opts.text,
                              title: opts.title,
                            });
                            setShowInput(true);
                          }}
                        ></Button>
                      </td>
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
