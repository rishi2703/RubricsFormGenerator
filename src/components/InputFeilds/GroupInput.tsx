import { useAppDispatch, useAppSelector } from '@/hooks';
import { AppDispatch, setSelectedGroup } from '@/store';
import { useEditGroupMutation, useGroupItemMutation } from '@/store/api/groupsApi';

import { Groupinputprop } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import {  X } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { Button } from '../ui/button';
import { Label } from '@radix-ui/react-dropdown-menu';

const groupSchema = z.object({
  title: z.string().min(3, 'Please enter  valid Group title at least 3 Character'),
});

type groupInputData = z.infer<typeof groupSchema>;

const GroupInput = ({ closeModal, refetch, editData }: Groupinputprop) => {
  const [groupMutation] = useGroupItemMutation();
  const [editMutation] = useEditGroupMutation();
  const dispatch: AppDispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<groupInputData>({
    resolver: zodResolver(groupSchema),
    defaultValues: {
      title: editData?.title || '',
    },
  });

  const onSubmit = async (formData: groupInputData) => {
    try {
      let result;
      if (editData) {
        result = await editMutation({ id: editData.id, title: formData.title }).unwrap();
        console.log('Edited:', result);
      } else {
        result = await groupMutation(formData).unwrap();
        console.log(formData);
        console.log('res', result);
        dispatch(setSelectedGroup(result));
      }
      refetch();
      if (closeModal) closeModal();
    } catch (err) {
      console.log(err);
    }
  };
  
  useEffect(() => {
    if (editData) {
      reset({ title: editData.title });
    } else {
      reset({ title: '' });
    }
  }, [editData, reset]);
  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40">
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full  items-center justify-center p-4 text-center">
            <div className="w-full max-w-[430px] max-h-[700px] overflow-y-auto relative transform overflow-hidden rounded-xl align-middle shadow-xl transition-all   bg-[#151517]">
              <div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="flex justify-between items-center p-4">
                    <div className="text-2xl font-semibold ml-2 text-white">
                      {editData ? 'Edit Group' : 'Add Group'}
                    </div>
                    <span className="ml-8 text-white" onClick={() => closeModal?.()}>
                      <X />
                    </span>
                  </div>
                  <hr className="text-gray-500" />
                  <div className=" h-45 flex  flex-col  m-2  justify-center ">
                    {' '}
                    <div className="mx-2  flex items-center text-white">
                      <Label>Enter Group Name</Label>
                    </div>
                    <div className=" flex items-center  mx-2">
                      <input
                        type="text"
                        placeholder="Enter Group Name"
                        {...register('title')}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-blue-100"
                      />
                    </div>
                    {errors.title && (
                      <p className="text-red-500 text-sm ml-4">{errors.title.message}</p>
                    )}
                    <div className=" flex items-center justify-end m-4">
                      <Button
                      variant={'delete'}
                        onClick={() => closeModal}
                      >
                        cancel
                      </Button>
                      <Button
                      variant={'submit'}
                        onClick={() => closeModal}
                      >
                        submit
                      </Button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default GroupInput;
