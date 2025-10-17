import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/hooks';

import {
  useRubricsEvaluationDataQuery,
  useRubricsEvaluationDeleteMutation,
} from '@/store/api/myRubrics';
import { setRubricEvalutionData, setRubricEvalutionDelete } from '@/store/slices/myRubricsSlice';
import { RubricEvaluationId } from '@/types';
import { Label } from '@radix-ui/react-dropdown-menu';
import { useEffect } from 'react';

const ReportPage = () => {
  const [deleteEvaluation] = useRubricsEvaluationDeleteMutation();
  const dispatch = useAppDispatch();
  const reportList = useAppSelector((state) => state.myRubrics.MyRubricEvalution);

  const { data, isLoading, isError, error, refetch } = useRubricsEvaluationDataQuery();
  useEffect(() => {
    if (data) {
      dispatch(setRubricEvalutionData(data));
    }
    refetch();
  }, [data, dispatch]);

  const handleDelete = async (id: RubricEvaluationId) => {
    try {
      const result = await deleteEvaluation(id).unwrap();
      if (result) {
        dispatch(setRubricEvalutionDelete(id));
        console.log(id);
        refetch();
      } else {
        console.log('Group could not be deleted');
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div className="p-8">
        <div className="bg-white h-96 w-86 ">
          {reportList.map((Reports) => (
            
            <div key={Reports.id}>
              <div className="flex justify-start py-4 gap-8">
                <Label className="font-semibold">Intern Name</Label>
                <div>{Reports.internName}</div>
                <Label className="font-semibold">Evaluater Name</Label>
                <div>{Reports.evaluator}</div>
              </div>
              <div className="flex justify-start py-4 gap-8">
                <Label className="font-semibold">Department</Label>
                <div>{Reports.department}</div>
                <Label className="font-semibold">Evaluation</Label>
                 <div>{Reports.evaluationDate}</div>
              </div>
              <div className="flex">
               
                <div>{Reports.recommendations}</div>
              </div>
              <div className="flex justify-end items-center mr-4">
                {' '}
                <Button variant={'destructive'} onClick={() => handleDelete({ id: Reports.id })}>
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ReportPage;
