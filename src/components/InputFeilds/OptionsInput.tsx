import { useAppDispatch } from '@/hooks';
import { AppDispatch, setCreateOptions } from '@/store';
import { useEditOptionMutation, useOptionNameMutation } from '@/store/api/optionsApi';
import { Optionsinputprop } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label } from '@radix-ui/react-dropdown-menu';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';

const optionsSchema = z.object({
  title: z.string().min(3, 'Please enter a valid title'),
  text: z.string().min(3, 'Please enter a valid option'),
});
type optionsInputData = z.infer<typeof optionsSchema>;

const OptionsInput = ({ closeModal, quesId, editData, refetch }: Optionsinputprop) => {
  const [optionsMutation] = useOptionNameMutation();
  const [editOptionMutation] = useEditOptionMutation();
    const [serverError, setServerError] = useState<string | null>(null);
  const dispatch: AppDispatch = useAppDispatch();
 const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    
  } = useForm<optionsInputData>({
    resolver: zodResolver(optionsSchema),
    defaultValues: {
      text: '',
    },
  });

  const onSubmit = async (optionData: optionsInputData) => {
    try {
       setServerError(null);
      let result;
      if (editData) {
        result = await editOptionMutation({
          questionId: editData.questionId,
          text: optionData.text,
          title: optionData.title,
          id: editData.id,
        }).unwrap();
        console.log('Edited:', result);
      } else {
        result = await optionsMutation({
          quesId: quesId,
          text: optionData.text,
          title: optionData.title,
        }).unwrap();
        dispatch(setCreateOptions(result));
      }
      refetch();
      closeModal?.();
    } catch (error:any) {
      console.log(error);
   let message = 'Something went wrong';
  
  if (error?.data?.message) {
    message = error.data.message;
  } else if (error?.error) {
    message = error.error;
  } else if (typeof error === 'string') {
    message = error;
  }

      setServerError(message);
    }
  };
  useEffect(() => {
    if (editData) {
      reset({ text: editData.text, title: editData.title });
    } else {
      reset({ text: '', title: '' });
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
                    <div className="text-2xl  font-semibold ml-2 ">
                      {editData ? 'Edit Option' : 'Add Option'}
                    </div>
                    <span className="ml-8" onClick={() => closeModal?.()}>
                      <X />
                    </span>
                  </div>

                  <hr className="text-gray-500" />
                  <div className=" h-65 flex  flex-col  m-2  justify-center ">
                    <div className="mx-2 flex items-center">
                      <Label>*Enter Option Title</Label>
                    </div>
                    <div className="flex items-center mx-2">
                      <input
                        type="text"
                        placeholder="Enter option title"
                        {...register('title')}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-blue-100"
                      />
                    </div>
                    {errors.title && (
                      <p className="text-red-500 text-sm ml-4">{errors.title.message}</p>
                    )}
                    <div className="mx-2  flex items-center">
                      <Label> *Enter Option Name</Label>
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

                    {serverError && <p className="text-red-600">{serverError}</p>}

                    <div className=" flex items-center justify-end m-4">
                        <span
                        className="border-2   rounded-lg bg-red-600 px-2 py-1 text-white mx-2"
                        onClick={() => closeModal?.()}
                      >
                        cancel
                      </span>
                      <button
                        type="submit"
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

export default OptionsInput;
