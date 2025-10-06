import { useAppDispatch } from '@/hooks';
import { AppDispatch, setCreateQues } from '@/store';
import { useEditQuestionMutation, useQuestionNameMutation } from '@/store/api/questionsApi';
import { Quesinputprop } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label } from '@radix-ui/react-dropdown-menu';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';

const questionSchema = z.object({
  text: z.string().min(3, 'Please enter a validusertitle'),
});
type questionInputData = z.infer<typeof questionSchema>;

const QuesInput = ({ closeModal, groupId, editData, refetch }: Quesinputprop) => {
  const [questionMutation] = useQuestionNameMutation();
  const [editquesMutation] = useEditQuestionMutation();
  const dispatch: AppDispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<questionInputData>({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      text: editData?.text || '',
    },
  });
  
  const onSubmit = async (questiondata: questionInputData) => {
    try {
      let result;
      if (editData) {
        result = await editquesMutation({
          id: editData.id,
          text: questiondata.text,
          quesId: editData.quesId,
        }).unwrap();
        console.log('Edited:', result);
      } else {
        result = await questionMutation({ id: groupId, text: questiondata.text }).unwrap();
        console.log({ groupId, questiondata });
        console.log('res', result);
        dispatch(setCreateQues(result));
      }
      refetch();
      if (closeModal) closeModal();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (editData) {
      reset({ text: editData.text });
    } else {
      reset({ text: '' });
    }
  }, [editData, reset]);

  return (
    <div>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40">
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full  items-center justify-center p-4 text-center">
            <div className="w-full max-w-[430px] max-h-[700px] overflow-y-auto relative transform overflow-hidden rounded-2xl align-middle shadow-xl transition-all  bg-white">
              <div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="flex justify-between items-center p-4">
                    <div className="text-2xl text-start font-bold ml-2  ">
                      {editData ? 'Edit Question' : 'Add Question'}
                    </div>
                    <span className="ml-8" onClick={() => closeModal?.()}>
                      <X />
                    </span>
                  </div>
                  <hr className="text-gray-500" />
                  <div className=" h-45 flex  flex-col  m-2  justify-center ">
                    {' '}
                    <div className="mx-2  flex items-center">
                      {' '}
                      <Label> *Enter Question Name</Label>
                    </div>
                    <div className=" flex items-center mx-2">
                      <input
                        type="text"
                        placeholder="Enter question Name"
                        {...register('text')}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-blue-100"
                      />
                    </div>
                    {errors.text && (
                      <p className="text-red-500 text-sm ml-4">{errors.text.message}</p>
                    )}
                    <div className=" flex items-center justify-start m-4">
                      <span
                        className="border-2   rounded-lg bg-red-600 px-2 py-1 text-white mx-2"
                        onClick={() => closeModal?.()}
                      >
                        cancel
                      </span>
                      <button
                        className="border-2   rounded-lg bg-blue-600 px-2 py-1 text-white m-2"
                        onClick={() => closeModal}
                      >
                        submit
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default QuesInput;
